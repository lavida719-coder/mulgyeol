# 물결수산 · mulgyeol

고등어, 연어, 광어, 참돔의 특징과 어울리는 요리를 소개하는 한국어 생선 도감입니다. Next.js App Router를 사용하는 정적 프론트엔드입니다. 검색, 분류 필터, 어종 상세 보기는 브라우저에서 동작합니다.

## 로컬 실행

Node.js 22 이상이 필요합니다.

```sh
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. `npm run build`로 정적 파일을 `out/`에 생성할 수 있습니다.

## Vercel 배포

Vercel에서 **Add New → Project**를 선택하고 GitHub의 `lavida719-coder/mulgyeol` 저장소를 가져옵니다. 프레임워크는 **Next.js**, 빌드 명령은 기본값을 사용합니다. 환경 변수는 필요 없습니다.
