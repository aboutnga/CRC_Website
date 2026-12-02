import assert from 'node:assert/strict';
import {eligibleDaily,deduplicateDailyEvents,isKoreanConsumerReport} from '../src/data/dailyEditorial';
import {samePeopleStory,peopleCategory} from '../src/data/sportsEntertainment';
const item=(title:string,date='2026-12-02T15:00:00Z')=>({title,date,url:'https://www.koreadaily.com/article/'+encodeURIComponent(title),sourceId:'news-koreadaily',summary:''});
for(const title of ['상담 접근성 높인 샬롬센터…1일 커머스로 사무실 이전','서울법대 동문들 모이세요…10일 송년 음악회 개최','상의 이사 116명…외연 큰 폭 확장','김대순 회장 떠나도 나눔은 계속…유족, 수만불 부의금 전액 기부','계간 문예지 미주문학 겨울호 발간','타이거 우즈, 시니어 투어 병행 공식화'])assert(!eligibleDaily(item(title)),title);
for(const pair of [
['낸드값 꺾여도 “내후년 메모리 더 부족”…마이크론의 호언','낸드값 꺾였는데 “메모리 더 부족”…마이크론 자신감, 이번엔 다를까'],
['美국무 “우크라전 확산 위험 커져”…나토 회원국 영토 침범 경고','“우크라전, 나토 영토로 번질 위험”…美국무 경고'],
['한인 파이프 폭탄 소지 혐의 체포…폭발로 손 일부 절단 중상','길거리서 파이프 폭탄 터뜨린 한인 체포'],
['첫 청문회 모르쇠 젠슨황…美의회 초당적 비난에 갈수록 험로','젠슨 황, 연방의회 청문회서 칩 중국 유출 인정']
]) {const early=item(pair[1],'2026-12-02T13:00:00Z');assert.deepEqual(deduplicateDailyEvents([item(pair[0]),early]),[early]);}
assert(samePeopleStory(item('김도영, 프로야구 대상 수상'),item('김도영 2026 프로야구대상도 최고 영예')));
assert.equal(peopleCategory('안세영 금메달 더 따야 하는데...배드민턴 호날두, BWF에 작심 발언!'),null);
assert(eligibleDaily({...item('에퀴팩스 집단소송 최대 280불 보상'),summary:'미국 신용평가기관 크레딧 점수 오류로 피해를 본 소비자 보상'}));
assert(eligibleDaily(item('미중러정상 자리배치 갑론을박…일반적 의전')));
assert.equal(deduplicateDailyEvents([item('710번 프리웨이 침수 전면 통제'),item('710번 프리웨이 일부 통행 재개')]).length,2);
console.log('PASS: December 2 publicity exclusions, earliest event winners, distinct traffic developments, people-news subject and award deduplication');


assert(isKoreanConsumerReport(item('에퀴팩스 집단소송 최대 280불 보상')));

import {sameStory} from '../src/data/newsDuplicates';
assert(sameStory(item('에퀴팩스&lt;신용평가기관&gt; 집단소송 최대 280불 보상'),item('에퀴팩스 집단소송 최대 280불 보상')));
assert(!eligibleDaily(item('10일 로빈 하 작가 온라인 강연')));
assert.equal(deduplicateDailyEvents([item('블랙록, 7주만에 美 기술주 비중확대'),item('블랙록, 美주식 비중확대로 상향…7주만')]).length,1);
