# 가성비살림장부

생활·살림 가성비 꿀템을 단가로 모아 두는 링크 페이지입니다. 빌드 없이 `index.html`과 정적 파일만으로 동작하며, GitHub Pages, Vercel, Cloudflare Pages에 그대로 올릴 수 있습니다.

공개 주소는 <https://gasungbi-salim.github.io/> 입니다. `main` 브랜치 루트에 올리면 GitHub Pages 사용자 사이트로 게시됩니다.

상품과 채널 주소는 [`data.js`](data.js) 한 파일에 있습니다.

## 상품 추가하기

1. `data.js`의 `products` 배열을 엽니다.
2. 아래 모양을 복사해 항목을 하나 넣습니다. 배열의 맨 위, 맨 아래, 어디든 괜찮습니다. 화면에서는 **번호가 큰 항목이 위로** 올라갑니다.

```js
{
  n: 4,
  name: "상품 이름",
  note: "100ml당 890원 · 12/14 기준",
  url: "https://link.coupang.com/a/예시",
  image: "https://thumbnail.coupangcdn.com/thumbnails/remote/230x230ex/상품이미지.jpg",
},
```

| 필드 | 설명 |
| --- | --- |
| `n` | 고정 번호. 영상에서 "프로필 링크 4번"처럼 안내하는 번호입니다. 한 번 정하면 바꾸지 마세요. 다른 항목과 겹치면 안 됩니다. |
| `name` | 상품명. 검색창에서 이 이름으로 찾을 수 있습니다. |
| `note` | 카드에 보이는 한 줄 메모. 단가와 기준일을 적기 좋습니다. |
| `url` | 쿠팡 파트너스 링크. `https://`로 시작해야 합니다. 아직 없으면 `"#"` |
| `image` | 카드 왼쪽에 크게 들어가는 대표 이미지입니다. 쿠팡 상품 이미지 주소(`https://thumbnail….coupangcdn.com/…`)를 그대로 붙여 넣거나, `assets/` 안 파일은 `"assets/상품.jpg"`처럼 적습니다. png, jpg, jpeg, gif, webp, svg. 비우면 `""`. 주소가 없거나 열리지 않으면 크림색 칸에 번호만 보입니다. 이미지는 정사각으로 잘리고(`object-fit: cover`), 화면 밖에 있을 때는 나중에 불러옵니다. 번호 배지는 이미지가 있어도 카드에 남습니다. |

상품 링크는 새 탭으로 열리고 `rel="sponsored noopener"`가 자동으로 붙습니다. HTML은 수정하지 않아도 됩니다.

주소를 `https://내주소/#4`처럼 공유하면 4번 카드로 스크롤되고 테두리가 강조됩니다. 예전 영상이 가리키는 번호가 바뀌지 않도록, 이미 공개한 번호는 그대로 두세요.

검색창은 번호 또는 상품명으로 걸러 냅니다. `3`은 3번과 이름에 3이 들어간 항목, `3번`은 3번만 찾습니다.

## 채널 주소 바꾸기

`data.js`의 `channels`에서 유튜브, 인스타그램, 스레드의 `url`을 실제 주소로 바꿉니다. `note`는 카드 아래 한 줄입니다. 채널을 늘리려면 같은 모양으로 한 칸 추가하면 됩니다. `id`는 `youtube`, `instagram`, `threads`일 때 아이콘이 붙고, 그 외에는 링크 아이콘이 붙습니다.

## 상단 안내 문구

화면 맨 위에 고정된 문구는 쿠팡 파트너스 고지입니다. 아래 문장을 지우거나 바꾸지 마세요.

> 이 페이지의 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.

## 로컬에서 보기

저장소 폴더에서:

```bash
python3 -m http.server 8080
```

브라우저에서 <http://localhost:8080> 을 엽니다. `data.js`는 스크립트라서 서버 없이 `index.html`을 직접 열어도 목록은 보입니다. 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard)를 jsDelivr CDN으로 불러오며, 연결이 안 되면 기기의 한글 글꼴로 표시됩니다. 접속 통계나 추적 스크립트는 넣지 않았습니다.

파일을 저장한 뒤 새로고침했을 때 목록이 비어 있으면 `data.js`의 따옴표와 괄호를 확인하세요.

## 공유 미리보기

`index.html`의 `og:title`은 **가성비살림장부**이고, `og:image`는 프로필 사진 `assets/profile.jpg`입니다. 주소는 `https://gasungbi-salim.github.io/` 기준으로 넣어 두었습니다. 도메인을 바꾸면 그 주소도 같이 바꾸세요.

## GitHub Pages

이 저장소는 사용자 사이트입니다. `main` 루트에 푸시하면 <https://gasungbi-salim.github.io/> 로 열립니다. 경로는 `assets/...`, `data.js`처럼 상대 경로입니다.

다른 계정에 올릴 때:

1. 이 폴더를 GitHub 저장소에 푸시합니다.
2. 저장소 **Settings → Pages**로 이동합니다.
3. **Build and deployment**에서 Source를 **Deploy from a branch**로 둡니다.
4. Branch는 배포할 브랜치(보통 `main`), folder는 **`/ (root)`** 를 고르고 저장합니다.
5. 잠시 뒤 주소가 열립니다. 저장소 이름이 `<사용자명>.github.io`이면 `https://<사용자명>.github.io/` 이고, 그 외에는 `https://<사용자명>.github.io/<저장소명>/` 입니다.

루트의 `.nojekyll` 파일 때문에 GitHub Pages가 Jekyll로 파일을 가공하지 않습니다. 빌드 명령은 필요 없습니다.

## Vercel

1. [vercel.com](https://vercel.com)에서 **Add New → Project**로 Git 저장소를 가져옵니다.
2. Framework Preset은 **Other**를 고릅니다.
3. Build Command는 비웁니다. Output Directory는 저장소 루트(`.`)로 둡니다.
4. **Deploy**를 누릅니다.

루트의 `index.html`이 그대로 사이트가 됩니다.

## Cloudflare Pages

1. Cloudflare 대시보드에서 **Workers & Pages → Create → Pages → Connect to Git**으로 저장소를 연결합니다.
2. Framework preset은 **None**으로 둡니다.
3. Build command는 비웁니다.
4. Build output directory는 `/` 로 둡니다.
5. **Save and Deploy**를 누릅니다.

직접 업로드하려면 이 폴더 전체를 **Workers & Pages → Create → Upload assets**로 올려도 됩니다. 빌드 결과물이 아니라 이 파일들 자체가 사이트입니다.
