"""본인 프로필 CRUD API. 다른 사용자의 ID를 받는 경로는 제공하지 않는다."""

from fastapi import APIRouter, HTTPException, Response
from postgrest.exceptions import APIError

from src.app.auth_app import CurrentUser
from src.db import profile as profile_db
from src.model.profile_model import ProfileCreateModel, ProfileResponse, ProfileUpdateModel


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
