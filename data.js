/* 가성비살림장부 — 목록은 이 파일만 고치면 됩니다.
   n      고정 번호. 영상에서 "N번"이라고 안내한 번호이므로 한 번 정하면 바꾸지 마세요.
   name   상품명
   note   한 줄 메모. 예: "100ml당 890원 · 12/14 기준"
   url    쿠팡 파트너스 링크(https). 아직 없으면 "#"
   image  상품 대표 이미지. 쿠팡 썸네일 주소(https://thumbnail….coupangcdn.com/…)
          또는 "assets/파일명.jpg". 없거나 깨지면 크림색 칸에 번호만 보입니다.
   번호가 클수록 화면 위에 나옵니다. 배열 순서는 상관없습니다.
   마지막 항목 뒤에 쉼표가 있어도 됩니다.
*/
window.PAGE_DATA = {
  products: [
    {
      n: 3,
      name: "예시 상품 3",
      note: "100g당 OOO원 · 12/14 기준",
      url: "#",
      image: "assets/thumb-3.svg",
    },
    {
      n: 2,
      name: "예시 상품 2",
      note: "1개당 OOO원 · 12/14 기준",
      url: "#",
      image: "assets/thumb-2.svg",
    },
    {
      n: 1,
      name: "예시 상품 1",
      note: "100ml당 OOO원 · 12/14 기준",
      url: "#",
      image: "assets/thumb-1.svg",
    },
  ],
  channels: [
    {
      id: "youtube",
      name: "유튜브",
      note: "채널 주소로 바꿔 주세요",
      url: "https://www.youtube.com/",
    },
    {
      id: "instagram",
      name: "인스타그램",
      note: "프로필 주소로 바꿔 주세요",
      url: "https://www.instagram.com/",
    },
    {
      id: "threads",
      name: "스레드",
      note: "프로필 주소로 바꿔 주세요",
      url: "https://www.threads.net/",
    },
  ],
};
