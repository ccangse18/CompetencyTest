const {test} = require('node:test');
const assert = require('node:assert/strict');
const {safeUrl,version,proposalState,confirmation} = require('../static/js/chat.js');
const proposal = {status:'pending',profile_version:'2026-12-23T00:00:00.123400+00:00',changes:[{field:'region',proposed_value:'부산'}]};
test('외부 링크는 자격정보 없는 HTTP(S)만 허용',()=>{assert.equal(safeUrl('javascript:alert(1)'),null);assert.equal(safeUrl('https://user:pass@example.com'),null);assert.equal(safeUrl('https://example.com'),'https://example.com/');});
test('프로필 버전은 마이크로초를 보존',()=>{assert.equal(version(proposal.profile_version),'2026-12-23T00:00:00.1234Z');assert.equal(proposalState(proposal,{updated_at:'2026-12-23T00:00:00.123401Z'},true),'stale');assert.equal(proposalState(proposal,{updated_at:'2026-12-23T00:00:00.1234Z'},true),'pending');});
test('명시적 동의와 제안 내 선택 필드만 전송',()=>{assert.throws(()=>confirmation(proposal,['region'],false,false));assert.throws(()=>confirmation(proposal,[],true,false));assert.throws(()=>confirmation(proposal,['birth_year'],true,false));assert.deepEqual(confirmation(proposal,['region','region'],true,true),{confirm:true,fields:['region'],run_recommendations:true,recommendation_limit:5});});
test('완료 및 결과 미확인 상태는 재승인 방지',()=>{assert.equal(proposalState({...proposal,status:'applied'},null,true),'applied');assert.equal(proposalState(proposal,null,false,true),'uncertain');});
