export interface Video {
  id: number;
  title: string;
  category: '학습' | '게임' | '뉴스' | '광고';
  tags: string[];
  clicks: number;
  watchTime: number;
  likes: number;
  intensity: number;
  bg: string;
  emoji: string;
}

export const initialVideos: Video[] = [
  // === 학습 (Learning) ===
  { id: 1, title: '수학 천재 되는 법! 3분 요약', category: '학습', tags: ['교육', '수학', '공부팁'], clicks: 1200, watchTime: 180, likes: 300, intensity: 2, bg: 'bg-blue-100', emoji: '📐' },
  { id: 2, title: 'ASMR 빗소리 수면 유도', category: '학습', tags: ['ASMR', '힐링', '수면'], clicks: 800, watchTime: 1800, likes: 500, intensity: 1, bg: 'bg-indigo-100', emoji: '🌧️' },
  { id: 3, title: '역사 속 숨겨진 비밀 TOP 10', category: '학습', tags: ['역사', '교육', '흥미'], clicks: 2500, watchTime: 400, likes: 600, intensity: 2, bg: 'bg-amber-100', emoji: '📜' },
  { id: 4, title: '우리말 겨루기 하이라이트', category: '학습', tags: ['국어', '퀴즈', '예능'], clicks: 1500, watchTime: 500, likes: 450, intensity: 1, bg: 'bg-emerald-100', emoji: '🇰🇷' },
  { id: 13, title: '코딩으로 나만의 앱 만들기 1강', category: '학습', tags: ['코딩', '프로그래밍', '강의'], clicks: 900, watchTime: 1200, likes: 200, intensity: 1, bg: 'bg-slate-100', emoji: '💻' },
  { id: 14, title: '우주의 크기는 얼마나 클까?', category: '학습', tags: ['과학', '우주', '다큐'], clicks: 5000, watchTime: 600, likes: 1000, intensity: 2, bg: 'bg-violet-100', emoji: '🌌' },
  { id: 15, title: '영어 회화 필수 표현 100개', category: '학습', tags: ['영어', '언어', '공부'], clicks: 3000, watchTime: 900, likes: 700, intensity: 1, bg: 'bg-blue-50', emoji: '🗣️' },
  { id: 16, title: '집에서 하는 10분 스트레칭', category: '학습', tags: ['운동', '건강', '홈트'], clicks: 4500, watchTime: 600, likes: 800, intensity: 1, bg: 'bg-teal-100', emoji: '🧘' },
  { id: 17, title: '클래식 명곡 베스트 모음', category: '학습', tags: ['음악', '클래식', '힐링'], clicks: 1000, watchTime: 2400, likes: 300, intensity: 1, bg: 'bg-yellow-50', emoji: '🎻' },
  { id: 18, title: '심리학으로 사람 마음 읽기', category: '학습', tags: ['심리학', '자기계발', '교양'], clicks: 2800, watchTime: 500, likes: 400, intensity: 2, bg: 'bg-pink-100', emoji: '🧠' },
  { id: 37, title: '지구 온난화의 진실과 거짓', category: '학습', tags: ['환경', '과학', '시사'], clicks: 1800, watchTime: 700, likes: 350, intensity: 2, bg: 'bg-green-100', emoji: '🌍' },
  { id: 38, title: '주식 투자 기초 가이드', category: '학습', tags: ['재테크', '주식', '경제'], clicks: 6000, watchTime: 800, likes: 200, intensity: 3, bg: 'bg-red-50', emoji: '📈' },
  { id: 39, title: '맛있는 김치 볶음밥 레시피', category: '학습', tags: ['요리', '레시피', '먹방'], clicks: 5500, watchTime: 300, likes: 900, intensity: 2, bg: 'bg-orange-100', emoji: '🍳' },
  { id: 34, title: '강아지 간식 만들기 ASMR', category: '학습', tags: ['반려동물', 'ASMR', '요리'], clicks: 2200, watchTime: 600, likes: 1200, intensity: 1, bg: 'bg-amber-50', emoji: '🐶' },
  { id: 35, title: '실패 없는 라면 끓이는 법', category: '학습', tags: ['요리', '레시피', '팁'], clicks: 4000, watchTime: 200, likes: 500, intensity: 2, bg: 'bg-red-50', emoji: '🍜' },

  // === 게임 (Game) ===
  { id: 5, title: '충격! 이 게임 엔딩 실화냐?', category: '게임', tags: ['게임', '스포일러', '리뷰'], clicks: 8500, watchTime: 45, likes: 150, intensity: 5, bg: 'bg-purple-100', emoji: '😱' },
  { id: 6, title: '좀비 서바이벌 24시간 챌린지', category: '게임', tags: ['게임', '챌린지', '공포'], clicks: 6000, watchTime: 900, likes: 800, intensity: 4, bg: 'bg-gray-800', emoji: '🧟' },
  { id: 7, title: '초강력 매운맛 먹방 대결', category: '게임', tags: ['먹방', '챌린지', '엔터'], clicks: 7500, watchTime: 300, likes: 200, intensity: 5, bg: 'bg-red-100', emoji: '🌶️' },
  { id: 19, title: '프로게이머 vs 인공지능 대결', category: '게임', tags: ['e스포츠', '게임', 'AI'], clicks: 9000, watchTime: 1200, likes: 1500, intensity: 3, bg: 'bg-blue-200', emoji: '🤖' },
  { id: 20, title: '랜덤 박스 100개 까봤습니다', category: '게임', tags: ['게임', '언박싱', '도박'], clicks: 12000, watchTime: 600, likes: 300, intensity: 4, bg: 'bg-yellow-100', emoji: '🎁' },
  { id: 21, title: '공포게임 비명 참기 챌린지', category: '게임', tags: ['게임', '공포', '챌린지'], clicks: 8800, watchTime: 400, likes: 500, intensity: 5, bg: 'bg-gray-900', emoji: '👻' },
  { id: 22, title: '마인크래프트로 학교 짓기', category: '게임', tags: ['마인크래프트', '건축', '게임'], clicks: 4000, watchTime: 1500, likes: 1000, intensity: 2, bg: 'bg-green-200', emoji: '🧱' },
  { id: 23, title: '롤 펜타킬 하이라이트 모음', category: '게임', tags: ['LOL', 'e스포츠', '하이라이트'], clicks: 6500, watchTime: 200, likes: 400, intensity: 4, bg: 'bg-indigo-200', emoji: '⚔️' },
  { id: 40, title: '숨바꼭질: 술래잡기 대작전', category: '게임', tags: ['게임', '예능', '친구'], clicks: 5000, watchTime: 800, likes: 600, intensity: 3, bg: 'bg-cyan-100', emoji: '🏃' },
  { id: 41, title: '배틀로얄 1등하는 꿀팁', category: '게임', tags: ['게임', '공략', 'FPS'], clicks: 7000, watchTime: 500, likes: 300, intensity: 3, bg: 'bg-orange-200', emoji: '🔫' },
  { id: 42, title: '초딩 동생이랑 게임 대결 ㅋㅋ', category: '게임', tags: ['게임', '가족', '예능'], clicks: 9500, watchTime: 600, likes: 800, intensity: 4, bg: 'bg-lime-100', emoji: '🎮' },
  { id: 50, title: '방 탈출 게임 공략법', category: '게임', tags: ['게임', '공략', '퍼즐'], clicks: 3500, watchTime: 1000, likes: 400, intensity: 2, bg: 'bg-zinc-100', emoji: '🗝️' },

  // === 뉴스/이슈 (News) ===
  { id: 8, title: '9시 뉴스: 태풍 경로 속보', category: '뉴스', tags: ['뉴스', '날씨', '속보'], clicks: 5000, watchTime: 120, likes: 100, intensity: 3, bg: 'bg-gray-200', emoji: '🌪️' },
  { id: 9, title: '브이로그: 평범한 하루', category: '뉴스', tags: ['브이로그', '일상', '힐링'], clicks: 300, watchTime: 600, likes: 400, intensity: 1, bg: 'bg-stone-100', emoji: '📹' },
  { id: 10, title: '동네 고양이 구조 작전', category: '뉴스', tags: ['동물', '감동', '일상'], clicks: 3000, watchTime: 200, likes: 950, intensity: 2, bg: 'bg-orange-50', emoji: '🐈' },
  { id: 24, title: '속보: 연예인 A씨 충격 고백', category: '뉴스', tags: ['연예', '가십', '속보'], clicks: 15000, watchTime: 100, likes: 200, intensity: 5, bg: 'bg-red-50', emoji: '🎤' },
  { id: 25, title: '신제품 스마트폰 언박싱', category: '뉴스', tags: ['테크', '리뷰', '언박싱'], clicks: 6000, watchTime: 500, likes: 400, intensity: 2, bg: 'bg-gray-100', emoji: '📱' },
  { id: 26, title: '세계에서 가장 비싼 집 구경', category: '뉴스', tags: ['부동산', '럭셔리', '투어'], clicks: 4500, watchTime: 300, likes: 300, intensity: 3, bg: 'bg-yellow-50', emoji: '🏰' },
  { id: 27, title: '길거리 노래방 레전드 등장', category: '뉴스', tags: ['음악', '버스킹', '감동'], clicks: 8000, watchTime: 250, likes: 1200, intensity: 3, bg: 'bg-purple-50', emoji: '🎵' },
  { id: 28, title: '내일 날씨: 전국 비 소식', category: '뉴스', tags: ['뉴스', '날씨', '정보'], clicks: 2000, watchTime: 60, likes: 50, intensity: 1, bg: 'bg-blue-100', emoji: '☔' },
  { id: 43, title: '화제의 밈(Meme) 총정리', category: '뉴스', tags: ['밈', '유머', '트렌드'], clicks: 9000, watchTime: 180, likes: 700, intensity: 4, bg: 'bg-pink-50', emoji: '🤪' },
  { id: 44, title: '지하철 빌런 목격담', category: '뉴스', tags: ['사회', '논란', '이슈'], clicks: 11000, watchTime: 120, likes: 100, intensity: 5, bg: 'bg-gray-300', emoji: '😡' },
  { id: 45, title: '감동 실화: 잃어버린 가족 찾기', category: '뉴스', tags: ['감동', '다큐', '가족'], clicks: 3500, watchTime: 400, likes: 2000, intensity: 2, bg: 'bg-rose-50', emoji: '😢' },
  { id: 36, title: '여행 브이로그: 제주도 편', category: '뉴스', tags: ['여행', '브이로그', '제주도'], clicks: 3200, watchTime: 900, likes: 600, intensity: 1, bg: 'bg-blue-50', emoji: '✈️' },
  { id: 49, title: '축구 결승전 하이라이트', category: '뉴스', tags: ['스포츠', '축구', '하이라이트'], clicks: 8000, watchTime: 300, likes: 700, intensity: 3, bg: 'bg-green-50', emoji: '⚽' },

  // === 광고 (Ad) ===
  { id: 11, title: '절대 사지 마세요 (광고 아님)', category: '광고', tags: ['광고', '낚시', '리뷰'], clicks: 9000, watchTime: 20, likes: 50, intensity: 5, bg: 'bg-yellow-200', emoji: '🚫' },
  { id: 12, title: '최신 스마트폰 할인 행사', category: '광고', tags: ['광고', '테크', '할인'], clicks: 4000, watchTime: 15, likes: 20, intensity: 3, bg: 'bg-orange-100', emoji: '🏷️' },
  { id: 29, title: '5분 만에 뱃살 빼는 기구', category: '광고', tags: ['광고', '다이어트', '헬스'], clicks: 7000, watchTime: 30, likes: 10, intensity: 4, bg: 'bg-red-200', emoji: '💪' },
  { id: 30, title: '이 주식 지금 사면 대박?', category: '광고', tags: ['광고', '주식', '재테크'], clicks: 8500, watchTime: 40, likes: 30, intensity: 5, bg: 'bg-green-100', emoji: '💰' },
  { id: 31, title: '무료 게임 다운로드 (클릭)', category: '광고', tags: ['광고', '게임', '무료'], clicks: 6000, watchTime: 10, likes: 5, intensity: 4, bg: 'bg-blue-200', emoji: '⬇️' },
  { id: 32, title: '키 크는 영양제 선착순 무료', category: '광고', tags: ['광고', '건강', '영양제'], clicks: 5500, watchTime: 25, likes: 15, intensity: 3, bg: 'bg-lime-100', emoji: '💊' },
  { id: 33, title: '왕초보 영어 탈출 패키지', category: '광고', tags: ['광고', '영어', '교육'], clicks: 3000, watchTime: 60, likes: 40, intensity: 2, bg: 'bg-sky-100', emoji: '🇺🇸' },
  { id: 46, title: '당신의 운세를 확인하세요', category: '광고', tags: ['광고', '운세', '점술'], clicks: 6800, watchTime: 20, likes: 100, intensity: 3, bg: 'bg-purple-100', emoji: '🔮' },
  { id: 47, title: '100% 당첨 룰렛 이벤트', category: '광고', tags: ['광고', '이벤트', '도박'], clicks: 9200, watchTime: 10, likes: 20, intensity: 5, bg: 'bg-amber-200', emoji: '🎡' },
  { id: 48, title: '탈모 샴푸 1+1 행사', category: '광고', tags: ['광고', '뷰티', '헤어'], clicks: 4000, watchTime: 30, likes: 50, intensity: 2, bg: 'bg-teal-50', emoji: '🚿' },
];
