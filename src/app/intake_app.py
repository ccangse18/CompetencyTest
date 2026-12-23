"""AI 상담에 먼저 필요한 질문을 제시하고 사용자 선택을 별도 승인 변경안으로 만든다."""
from datetime import datetime
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from src.app.auth_app import CurrentUser
from src.db import profile as profile_db, chat as chat_db
from src.model.profile_model import ProfileUpdateModel, validate_merged_profile
from src.model.chat_model import ProfileProposal, ProfileChange, ChatResponse
from src.model.intake_model import LABELS, definitions, pending_questions, display_value

router=APIRouter(prefix='/intake',tags=['먼저 묻는 상담'])

class IntakeReviewRequest(BaseModel):
    model_config=ConfigDict(extra='forbid')
    profile_version: str | None
    answers: ProfileUpdateModel
    confirm_review: bool = Field(strict=True)

@router.get('/me')
def start(user: CurrentUser):
    profile=profile_db.get_profile(user.id)
    if profile is not None and 'household_size' not in profile:
        raise HTTPException(503,'sql/migrations/003_profile_intake.sql을 먼저 적용하세요.')
    return {'profile':profile,'profile_version':profile.get('updated_at') if profile else None,'definitions':definitions(),'questions':pending_questions(profile),'message':'필요한 지원을 찾도록 몇 가지 여쭤볼게요. 모든 질문은 건너뛸 수 있고 승인 전에는 프로필을 바꾸지 않습니다.'}

@router.post('/review',response_model=ChatResponse,status_code=201)
def review(body: IntakeReviewRequest,user: CurrentUser):
    if not body.confirm_review:raise HTTPException(422,'검토할 답변의 상담 기록 저장에 동의해 주세요.')
    profile=profile_db.get_profile(user.id)
    baseline=profile.get('updated_at') if profile else None
    def version(value):return datetime.fromisoformat(value.replace('Z','+00:00')) if value else None
    try: same=version(body.profile_version)==version(baseline)
    except ValueError:same=False
    if not same:raise HTTPException(409,'프로필이 변경됐습니다. 다시 불러온 뒤 답변을 확인하세요.')
    answers=body.answers.model_dump(mode='json',exclude_unset=True)
    allowed={item['field'] for item in definitions()}
    if any(field not in allowed or value is None for field,value in answers.items()):raise HTTPException(422,'문답에서 선택한 항목만 검토할 수 있습니다.')
    try:validate_merged_profile(profile,answers)
    except ValidationError:raise HTTPException(422,'가구원 수와 자녀 수 등 응답 조건을 확인하세요.') from None
    # 서버 선택지에 없는 임의 문구·금액을 문답 경로에서 저장하지 않는다.
    specs={item['field']:item for item in definitions()}
    for field,value in answers.items():
        spec=specs[field]
        if 'options' in spec:
            valid=[option['value'] for option in spec['options']]
            values=value if spec['type']=='multi' else [value]
            if any(item not in valid for item in values):raise HTTPException(422,'제공된 선택지를 확인하세요.')
    changes=[]
    for field,value in answers.items():
        if (profile or {}).get(field)==value:continue
        changes.append(ProfileChange(field=field,previous_value=(profile or {}).get(field),proposed_value=value,evidence='구조화 문답에서 사용자가 선택·확인: '+display_value(field,value)))
    if not changes:raise HTTPException(422,'검토할 새 답변이 없습니다.')
    proposal=ProfileProposal(profile_version=baseline,changes=changes)
    question='질문형 상담 답변 검토\n'+'\n'.join(LABELS[c.field]+': '+display_value(c.field,c.proposed_value) for c in changes)
    answer='답변을 정리했습니다. 아래 변경안에서 저장할 항목을 선택하고 승인하세요. 소득·재산은 선택한 참고 범위이며 수급자격을 확정하지 않습니다. 프로필은 아직 변경되지 않았습니다.'
    saved=chat_db.create_chat(user.id,question,answer,proposal.model_dump(mode='json'),[])
    return ChatResponse(chat_id=saved['id'],answer=answer,follow_up_questions=[],profile_proposal=proposal,warnings=['이 답변 검토는 상담 기록에 저장됩니다. 상담 기록과 프로필은 각각 삭제할 수 있습니다.','소득·재산 답변은 이 과정에서 Gemini나 검색 임베딩에 전송하지 않았습니다.'],next_action='표시된 변경안 승인',sources=[],rag_status='disabled')
