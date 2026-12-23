"""기업마당 지원사업 API 연결과 원본 공고 정규화."""

import re
from datetime import datetime
from html import unescape
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

import httpx
from pydantic import ValidationError

from src.api.config import get_required_env
from src.model.support_model import SupportProgramRecord


BIZINFO_URL = "https://www.bizinfo.go.kr/uss/rss/bizinfoApi.do"
BIZINFO_ORIGIN = "https://www.bizinfo.go.kr"
# 지역은 추측하지 않고 원본 태그에 명시된 값만 저장한다.
REGIONS = {"전국", "서울", "부산", "대구", "인천", "광주", "전남광주", "대전", "울산", "세종", "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"}


class GovAPIError(Exception):
    # 키가 들어갈 수 있는 URL이나 원문 대신 안전한 코드·안내만 전달한다.
    def __init__(self, code: str, message: str):
        self.code = code
        self.message = message
        super().__init__(message)


class _TextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.hidden = 0

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.hidden += 1
        if tag in {"p", "div", "br", "li"}:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if tag in {"script", "style"} and self.hidden:
            self.hidden -= 1
        if tag in {"p", "div", "li"}:
            self.parts.append(" ")

    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)


def _text(value) -> str | None:
    # HTML 태그를 그대로 저장하지 않고 읽을 수 있는 글자로 바꾼다.
    if not isinstance(value, str):
        return None
    parser = _TextParser()
    parser.feed(unescape(value))
    parser.close()
    return " ".join("".join(parser.parts).split()) or None


def _pick(item: dict, *names: str) -> str | None:
    # 공식 응답의 기존 필드명과 새 필드명을 모두 지원한다.
    for name in names:
        value = _text(item.get(name))
        if value:
            return value
    return None


def _safe_url(value) -> str | None:
    if not isinstance(value, str) or not value.strip():
        return None
    value = unescape(value.strip())
    # 상대 경로는 기업마당 주소와 합친다. 이 링크를 서버가 다시 방문하지는 않는다.
    url = urljoin(BIZINFO_ORIGIN, value)
    try:
        parts = urlsplit(url)
        if parts.scheme not in {"https", "http"} or not parts.hostname or parts.username or parts.password:
            return None
        if any(char.isspace() for char in url):
            return None
    except ValueError:
        return None
    return url


def _period(value: str | None):
    # '예산 소진 시까지' 같은 문장을 임의의 마감일로 만들지 않는다.
    if not value:
        return None, None
    match = re.fullmatch(r"(\d{4}[-.]?\d{2}[-.]?\d{2})\s*[~～]\s*(\d{4}[-.]?\d{2}[-.]?\d{2})", value)
    if not match:
        return None, None
    try:
        start, end = [datetime.strptime(re.sub(r"[-.]", "", part), "%Y%m%d").date() for part in match.groups()]
        return (start, end) if start <= end else (None, None)
    except ValueError:
        return None, None


def normalize_program(item: dict) -> SupportProgramRecord:
    external_id = _pick(item, "pblancId", "seq")
    title = _pick(item, "pblancNm", "title")
    if not external_id or not title:
        raise ValueError("공고 ID 또는 제목이 없습니다.")
    period = _pick(item, "reqstBeginEndDe", "reqstDt")
    start, end = _period(period)
    description = _pick(item, "bsnsSumryCn", "description")
    if period:
        # 날짜로 변환해도 기간 원문을 보존해 공식 공고와 비교할 수 있게 한다.
        description = "\n".join(filter(None, [description, f"신청기간(원문): {period}"]))
    tags = _pick(item, "hashTags") or ""
    regions = list(dict.fromkeys(tag.strip() for tag in tags.split(",") if tag.strip() in REGIONS))
    return SupportProgramRecord(
        external_id=external_id,
        title=title,
        organization=_pick(item, "jrsdInsttNm", "author", "excInsttNm"),
        category=_pick(item, "pldirSportRealmLclasCodeNm", "lcategory"),
        region=",".join(regions) or None,
        description=description,
        # 지원대상은 참고 정보이며 상세 신청자격 전체를 뜻하지 않는다.
        eligibility=_pick(item, "trgetNm"),
        start_date=start, end_date=end,
        source_url=_safe_url(item.get("pblancUrl") or item.get("link")),
        apply_url=_safe_url(item.get("rceptEngnHmpgUrl")),
    )


def fetch_support_programs(limit: int = 20, hashtags: str | None = None) -> list[dict]:
    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= 100:
        raise ValueError("수집 건수는 1~100 사이여야 합니다.")
    key = get_required_env("BIZINFO_API_KEY")
    params = {"crtfcKey": key, "dataType": "json", "searchCnt": limit}
    if hashtags and hashtags.strip():
        params["hashtags"] = hashtags.strip()
    try:
        # 인증키가 쿼리 문자열에 포함되므로 응답 URL이나 예외 원문을 출력하지 않는다.
        with httpx.Client(timeout=30.0, follow_redirects=False) as client:
            response = client.get(BIZINFO_URL, params=params)
        if response.status_code in {401, 403}:
            raise GovAPIError("bizinfo_unauthorized", "기업마당 API 키와 사용 승인을 확인하세요.")
        if response.status_code == 429:
            raise GovAPIError("bizinfo_rate_limited", "기업마당 호출 제한입니다. 잠시 후 다시 시도하세요.")
        response.raise_for_status()
        payload = response.json()
    except httpx.TimeoutException:
        raise GovAPIError("bizinfo_timeout", "기업마당 응답 시간이 초과되었습니다.") from None
    except httpx.HTTPError:
        raise GovAPIError("bizinfo_unavailable", "기업마당 API에 연결하지 못했습니다. 서비스 상태와 API 사용 승인을 확인하세요.") from None
    except ValueError:
        raise GovAPIError("bizinfo_invalid_response", "기업마당 JSON 응답을 읽지 못했습니다. API 키와 사용 승인을 확인하세요.") from None

    # 공식 예시 jsonArray.item과 실제 제공되는 jsonArray 배열 형식을 구분한다.
    if not isinstance(payload, dict) or "jsonArray" not in payload:
        raise GovAPIError("bizinfo_invalid_response", "기업마당 응답 형식이 예상과 다릅니다. API 키와 사용 승인을 확인하세요.")
    rows = payload["jsonArray"]
    if isinstance(rows, dict) and "item" in rows:
        rows = rows["item"]
        if isinstance(rows, dict):
            rows = [rows]
    if not isinstance(rows, list) or any(not isinstance(row, dict) for row in rows):
        raise GovAPIError("bizinfo_invalid_response", "기업마당 공고 목록 형식이 예상과 다릅니다.")
    # 공급자가 요청보다 많이 보내더라도 작업량은 요청 범위 안으로 제한한다.
    return rows[:limit]


def normalize_programs(rows: list[dict]) -> tuple[list[SupportProgramRecord], int, int]:
    records = {}
    skipped = duplicates = 0
    for row in rows:
        try:
            record = normalize_program(row)
        except (ValueError, ValidationError):
            skipped += 1
            continue
        identity = (record.source, record.external_id)
        if identity in records:
            duplicates += 1
        records[identity] = record
    # 하나도 읽을 수 없는 응답을 정상적인 빈 수집으로 보고하지 않는다.
    if rows and not records:
        raise GovAPIError("bizinfo_no_valid_records", "ID와 제목이 있는 공고를 찾지 못했습니다. 기업마당 응답 형식을 확인하세요.")
    return list(records.values()), skipped, duplicates
