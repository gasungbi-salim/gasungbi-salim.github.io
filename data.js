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
  products: [],
  channels: [
    {
      id: "youtube",
      name: "유튜브",
      note: "",
      url: "https://www.youtube.com/channel/UCfBezQKsviPRD9uyQRPkROA",
    },
    {
      id: "instagram",
      name: "인스타그램",
      note: "",
      url: "https://www.instagram.com/godkaufmann/",
    },
    {
      id: "threads",
      name: "스레드",
      note: "",
      url: "https://www.threads.com/@godkaufmann",
    },
    {
      id: "naver",
      name: "네이버 블로그",
      note: "",
      url: "https://blog.naver.com/bestkaufmann",
    },
    {
      id: "tistory",
      name: "티스토리",
      note: "",
      url: "https://kaufmann.tistory.com",
    },
  ],
};
