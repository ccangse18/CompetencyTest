"""본인 프로필 CRUD API. 다른 사용자의 ID를 받는 경로는 제공하지 않는다."""

from datetime import datetime
from pydantic import ValidationError
from fastapi import APIRouter, HTTPException, Response
from postgrest.exceptions import APIError

from src.app.auth_app import CurrentUser
from src.db import profile as profile_db
from src.model.profile_model import ProfileCreateModel, ProfileResponse, ProfileUpdateModel, ProfileEditRequest, validate_merged_profile


router = APIRouter(prefix="/profile", tags=["사용자 프로필"])


@router.post("/me", response_model=ProfileResponse, status_code=201)
def create_profile(body: ProfileCreateModel, user: CurrentUser):
    try:
        # mode=json은 date 등을 Supabase에 보낼 수 있는 문자열로 바꾼다.
        return profile_db.create_profile(user.id, body.model_dump(mode="json"))
    except APIError as error:
        if error.code == "23505":
            raise HTTPException(409, "이미 프로필이 있습니다. 수정 API를 사용하세요.") from None
        raise


@router.get("/me", response_model=ProfileResponse)
def get_profile(user: CurrentUser):
    result = profile_db.get_profile(user.id)
    if result is None:
        raise HTTPException(404, "프로필이 없습니다. 먼저 등록하세요.")
    return result


@router.patch("/me", response_model=ProfileResponse)
def update_profile(body: ProfileUpdateModel, user: CurrentUser):
    current = profile_db.get_profile(user.id)
    if current is None:
        raise HTTPException(404, "수정할 프로필이 없습니다.")
    try:
        validate_merged_profile(current, body.model_dump(mode="json", exclude_unset=True))
    except ValidationError:
        raise HTTPException(422, "가구원 수와 자녀 수 등 입력 조건을 확인하세요.") from None
    # 생략한 값은 유지한다. 명시적으로 null을 보내면 해당 값을 초기화한다.
    result = profile_db.update_profile(user.id, body.model_dump(mode="json", exclude_unset=True))
    if result is None:
        raise HTTPException(404, "수정할 프로필이 없습니다.")
    return result


@router.delete("/me", status_code=204)
def delete_profile(user: CurrentUser):
    if not profile_db.delete_profile(user.id):
        raise HTTPException(404, "삭제할 프로필이 없습니다.")
    return Response(status_code=204)


@router.put("/me", response_model=ProfileResponse)
def edit_profile(body: ProfileEditRequest, user: CurrentUser):
    current = profile_db.get_profile(user.id)
    current_version = current.get("updated_at") if current else None
    def normalized(value):
        return datetime.fromisoformat(value.replace("Z", "+00:00")) if value else None
    try:
        same = normalized(body.profile_version) == normalized(current_version)
    except ValueError:
        same = False
    if not same:
        raise HTTPException(409, "프로필이 변경됐습니다. 다시 불러온 뒤 수정하세요.")
    changes = body.changes.model_dump(mode="json", exclude_unset=True)
    try:
        validate_merged_profile(current, changes)
    except ValidationError:
        raise HTTPException(422, "가구원 수와 자녀 수 등 입력 조건을 확인하세요.") from None
    if current is None:
        try:
            return profile_db.create_profile(user.id, changes)
        except APIError as error:
            if error.code == "23505":
                raise HTTPException(409, "프로필이 이미 생성됐습니다. 다시 확인하세요.") from None
            raise
    result = profile_db.update_profile_if_version(user.id, changes, current_version)
    if result is None:
        raise HTTPException(409, "프로필이 동시에 변경됐습니다. 다시 확인하세요.")
    return result
