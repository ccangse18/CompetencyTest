const {test} = require('node:test');
const assert = require('node:assert/strict');
const {validId,safeUrl,period,sourceName} = require('../static/js/recommend.js');
test('공고 ID는 UUID만 허용',()=>{assert.ok(validId('22222222-2222-4222-8222-222222222222'));assert.equal(validId('../auth/me'),false);assert.equal(validId('<script>'),false);});
test('공식 링크는 HTTP(S)만 허용',()=>{assert.equal(safeUrl('javascript:alert(1)'),null);assert.equal(safeUrl('https://secret@example.com'),null);assert.equal(safeUrl('//example.com'),null);assert.equal(safeUrl('https://example.com/notice'),'https://example.com/notice');});
test('기간 미확인을 상시 접수로 바꾸지 않는다',()=>{assert.equal(period({}), '시작일 미확인 ~ 마감일 미확인');assert.equal(period({start_date:'2026-12-01'}),'2026-12-01 ~ 마감일 미확인');});

test("생활·복지 출처를 기업 공고와 구분",()=>{assert.equal(sourceName("welfare_central"),"복지로 · 중앙부처 생활·복지");assert.equal(sourceName("bizinfo"),"기업마당 · 창업·기업");});
