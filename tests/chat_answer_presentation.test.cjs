const test=require('node:test'),assert=require('node:assert/strict');
const {answerPresentation}=require('../static/js/chat.js');
const notice='AI 상담은 참고 정보입니다. 최종 신청자격과 접수 여부는 공식 공고에서 확인하세요.';
const rag='검색 근거는 수집한 공고 요약입니다. 첨부 PDF나 웹 원문 전체를 읽은 결과는 아닙니다.';
const answer='지원 안내입니다.\n\n프로필은 아직 변경되지 않았습니다. 변경안이 있으면 내용을 확인한 뒤 별도로 승인하세요.\n'+notice+'\n'+rag;
test('승인 후 과거 고정 문구 대신 실제 저장 완료 상태, 참고 사항은 별도 보존',()=>{const row={answer,profile_proposal:{status:'applied',applied_fields:['region'],changes:[{}]}};const view=answerPresentation(row);assert.equal(view.body,'지원 안내입니다.');assert.match(view.status,/저장 완료: 지역/);assert.doesNotMatch(view.status,/아직/);assert.deepEqual(view.warnings,[notice,rag]);assert.equal(row.answer,answer);});
test('미승인 변경안과 변경안 없는 일반 상담 상태 구분',()=>{assert.match(answerPresentation({answer,profile_proposal:{changes:[{}]}}).status,/아직 저장되지/);assert.equal(answerPresentation({answer}).status,'');});
test('선택 문답의 기존 미변경 문구도 승인 후 제거',()=>{const view=answerPresentation({answer:'답변을 정리했습니다. 프로필은 아직 변경되지 않았습니다.',profile_proposal:{status:'applied'}});assert.equal(view.body,'답변을 정리했습니다.');assert.match(view.status,/저장 완료/);});
