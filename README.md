# Choe Group homepage

연구실 홈페이지 소스입니다. https://homepagechoe.github.io/ 에 게시됩니다.

## 내용 수정하기
글과 목록은 코드가 아니라 `data/` 폴더의 파일에 들어 있습니다.

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 연구실 소개, 연락처, 링크 | `data/site.json` |
| 연구 분야 | `data/research.json` |
| 논문 목록 | `data/publications.json` |
| 구성원 | `data/members.json` |
| 소식·수상 | `data/news.json` |

이미지는 `public/images/`에 넣습니다.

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
