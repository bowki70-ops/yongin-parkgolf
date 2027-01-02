/*!
 * 용인 파크골프 – 날짜별 구장 임시 휴장·개장 상태 공통 데이터 (course-status.js)
 * - 한국(Asia/Seoul) 기준 날짜 키 'YYYY-MM-DD'에만 자동 적용되고, 날짜가 지나면 자동 만료됩니다.
 * - portal.html(구장 현황 포털)과 index.html(첫 화면 긴급 공지 띠)이 이 파일 하나를 함께 읽습니다.
 * - 새 휴장·개장 소식이 생기면 아래 TODAY_COURSE_OVERRIDES에 날짜 키를 추가하고,
 *   HTML의 script 주소에 붙은 ?v= 버전 숫자를 올려 주세요.
 *
 * 구장 항목 필드
 *   status      : 'closed' (오늘 휴장) | 'open' (오늘 개장)
 *   label       : 화면에 보여 줄 구장 이름 (없으면 COURSE_LABELS 매핑 사용)
 *   badge       : portal.html PC 배지 문구 (예: '🔴 오늘 휴장 (오후 개장 예정)')
 *   mobileBadge : portal.html 모바일 배지 · 첫 화면 구장 목록 배지 문구 (예: '오늘 휴장')
 *   cardText    : portal.html 구장 카드 상태 문구
 *   reason      : 휴장·개장 사유 요약 (첫 화면 긴급 공지 띠에 표시)
 *   source      : 출처 (예: '밴드 공지 07:31')
 */
(function (global) {
  'use strict';

  // 구장 코드 → 화면 표시 이름 (label이 없는 항목의 기본값)
  var COURSE_LABELS = {
    pogok: '포곡구장',
    suji: '수지구장',
    giheung: '기흥구장',
    screen: '실내 스크린'
  };

  // 실제 확정된 날짜별 구장 상태만 둡니다 (테스트용 임시 데이터 금지).
  var TODAY_COURSE_OVERRIDES = {
    '2027-01-02': {
      pogok: {
        label: '포곡구장',
        status: 'closed',
        badge: '🔴 오늘 휴장 (오후 개장 여부 미정)',
        mobileBadge: '오늘 휴장',
        cardText: '🔴 오늘 휴장 (상황 봐가며 오후 개장 여부 결정 · 눈 결빙)',
        reason: '구장 내 눈이 얼어 결빙, 상황 봐가며 오후 개장 예정이나 계속되면 오늘 개장 어려울 수 있음',
        source: '밴드 공지 07:10'
      }
    },
    '2027-01-01': {
      pogok: {
        label: '포곡구장',
        status: 'closed',
        badge: '🔴 오늘 휴장 (오후 개장 예정)',
        mobileBadge: '오늘 휴장',
        cardText: '🔴 오늘 휴장 (상황 봐가며 오후 개장 예정 · 한파 주의보)',
        reason: '한파 주의보 발효(아침 -11℃, 체감 -18℃)로 임시 휴장, 기상 상황 봐가며 오후 개장 예정',
        source: '밴드 공지 07:31'
      }
    }
  };

  // 한국(Asia/Seoul) 기준 날짜 계산 – portal.html의 전역 getKstParts()와 이름이 겹치지 않게 별도 이름을 씁니다.
  function getKstDateParts(ts) {
    var d = new Date((typeof ts === 'number' ? ts : Date.now()) + 9 * 60 * 60 * 1000);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      date: d.getUTCDate(),
      day: d.getUTCDay()
    };
  }

  function getKstTodayKey(ts) {
    var p = getKstDateParts(ts);
    return p.year + '-' + String(p.month).padStart(2, '0') + '-' + String(p.date).padStart(2, '0');
  }

  global.COURSE_LABELS = COURSE_LABELS;
  global.TODAY_COURSE_OVERRIDES = TODAY_COURSE_OVERRIDES;
  global.getKstTodayKey = getKstTodayKey;
})(typeof window !== 'undefined' ? window : this);
