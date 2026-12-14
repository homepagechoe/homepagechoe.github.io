# Choe Group homepage

연구실 홈페이지 소스입니다. https://homepagechoe.github.io/ 에 게시됩니다.

## 내용 수정하기
글과 목록은 코드가 아니라 `data/` 폴더의 파일에 들어 있습니다.

| 메뉴 | 바꾸고 싶은 것 | 파일 |
|---|---|---|
| (공통) | 연구실 이름, 태그라인, 연락처, Join us 문구, 하단 링크 | `data/site.json` |
| Home | 소개문, 하이라이트 카드(커버·노벨 컬렉션) | `data/home.json` |
| Research | 연구 분야 | `data/research.json` |
| Team › Wonyoung Choe | 소속, 경력, 학력, 수상 | `data/team/professor.json` |
| Team › Members | 현 구성원, 졸업생 | `data/team/members.json` |
| Publications | 논문 목록 | `data/publications.json` |
| Awards & Honors | 수상 | `data/awards.json` |
| News | 소식 (수상은 자동으로 함께 표시) | `data/news.json` |
| Gallery | 사진 | `data/gallery.json` |
| (메뉴에 없음) 인턴 모집 페이지 `/intern/` | 모집 마감·인원·기간·월급, 장비 3가지(위아래로 한 줄씩), 하는 일(항목별 픽토그램 `icon`), 지원 자격·조건, 지원 방법, 구글폼 주소(`formUrl`) | `data/intern.json` |

이미지는 `public/images/` 아래 메뉴별 폴더(`home`, `research`, `team`, `publications`, `awards`, `gallery`, `intern`)에 넣습니다.

인턴 모집 페이지는 포스터 QR로 들어오는 단독 페이지라서 상단 메뉴와 하단 링크가 없고, 사이트 메뉴에서도 연결하지 않습니다. 장비 이미지는 4:5 비율(1200×1500px)로 `public/images/intern/`에 넣습니다. 화면에서는 칸 너비 가득 보이고 이름과 설명이 이미지 아래쪽에 겹쳐 나오므로, 장비는 위쪽 3분의 2 안에 오게 합니다. 지금 이미지는 제조사(Chemspeed, Bruker) 공식 제품 이미지를 어두운 바탕에 올린 것이라 목록 아래에 출처(`equipment.credit`)를 표시합니다.

GitHub 웹에서 파일을 열어 연필 아이콘으로 수정하고 커밋하면, 몇 분 뒤 사이트에 자동으로 반영됩니다. 반영 상태는 저장소의 **Actions** 탭에서 볼 수 있습니다.

## 내 컴퓨터에서 미리보기
Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev     # http://localhost:3000 에서 확인
npm run build   # 게시용 파일을 out/ 에 생성
```

## 구조
- Next.js 정적 사이트 (`next.config.mjs`의 `output: 'export'`)
- `main`에 push하면 `.github/workflows/deploy.yml`이 빌드 후 GitHub Pages에 게시
- 저장소 Settings → Pages → Source는 **GitHub Actions**여야 합니다
- Claude Code로 작업할 때의 규칙은 `CLAUDE.md`에 있습니다
