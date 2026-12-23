---
title: "글 쓰기"
description: "파일 이름과 머리말, 자주 쓰는 문법"
date: 2026-12-22 12:00:00 +0900
categories: [사용법, 글쓰기]
tags: [마크다운, 문법]
---

파일로 글을 쓰는 방법입니다. 브라우저에서 쓰는 방법은 [글 관리에서 글 쓰기]({{site.url}}/posts/writing-in-admin/)에, 사진은 [사진과 동영상 넣기]({{site.url}}/posts/photos-and-videos/)에 있습니다.

## 파일 만들기

`_posts` 안에 `YYYY-MM-DD-주소.md`로 만듭니다. 폴더는 마음대로 나눠도 됩니다. 이 글의 파일은 `2026-12-22-writing-posts.md`이고, 주소는 `/posts/writing-posts/`입니다.

맨 위에는 머리말을 적습니다. `title`, `description`, `categories`, `tags`는 꼭 있어야 합니다.

```yaml
---
title: "글 제목"
description: "목록과 검색 결과에 보이는 설명"
date: 2026-01-01 10:00:00 +0900
categories: [큰 카테고리, 작은 카테고리]
tags: [태그1, 태그2]
image:
  path: /assets/img/대표-이미지.png
---
```

## 안내 상자

> 도움이 되는 말
{: .prompt-tip }

> 알아 둘 것
{: .prompt-info }

> 조심할 것
{: .prompt-warning }

> 하면 안 되는 것
{: .prompt-danger }

## 다른 글로 연결

글 주소를 그대로 적습니다. [내 블로그로 바꾸기]({{site.url}}/posts/getting-started/)처럼 됩니다.

## 다른 언어로 옮기기

글 옆에 번역 파일을 두면, 방문자가 언어를 바꿨을 때 그 글도 바뀝니다. 이름은 `2026-12-22-writing-posts.en.md`처럼 끝에 언어(`en`, `ja`)를 붙입니다. 번역이 없는 글은 원본 그대로 보입니다.

```yaml
---
title: "Writing posts"
description: "File names, front matter and common syntax"
---
```

카테고리, 태그, 날짜는 원본을 따릅니다. 대표 이미지도 적지 않으면 원본의 것을 씁니다. 영어 글의 주소는 `/en/posts/writing-posts/`입니다. 글 관리에서 원본을 지우거나 주소를 바꾸면 번역도 함께 바뀝니다. 번역을 쓰고 고치는 것은 파일로 합니다.

카테고리와 태그 이름은 `src/config/site.ts`의 `names`에 한 번만 적으면 모든 글에서 바뀝니다.

## 목록과 표

- [x] 다 한 일
- [ ] 할 일

| 항목 | 뜻 |
| :-- | :-- |
| `pin: true` | 홈 맨 위에 고정 |
| `done: false` | 글은 열리지만 홈 목록에서 빠짐 |
| `published: false` | 블로그에 만들지 않음 |

`published: false`로 감춘 글도 저장소가 공개라면 GitHub에서는 보입니다.
