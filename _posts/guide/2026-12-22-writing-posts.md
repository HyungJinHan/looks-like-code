---
title: "글 쓰기"
description: "파일 이름과 머리말, 자주 쓰는 문법"
date: 2026-12-22 12:00:00 +0900
categories: [사용법, 글쓰기]
tags: [마크다운, 문법]
---

파일로 글을 쓰는 방법입니다. 브라우저에서 쓰는 방법은 [글 관리에서 글 쓰기]({{site.url}}/posts/writing-in-admin/)에, 사진은 [사진과 동영상 넣기]({{site.url}}/posts/photos-and-videos/)에 있습니다.

## 파일 만들기

[_posts에 새 파일 만들기]({{site.repo}}/new/main/_posts){: target="_blank" }를 열고, 이름 칸에 `2026-01-01-first-post.md`처럼 **날짜-주소.md**를 적습니다. 그러면 글의 주소는 `/posts/first-post/`가 됩니다. 폴더는 마음대로 나눠도 됩니다.

맨 위에는 머리말을 적습니다. `title`, `description`, `categories`, `tags`는 꼭 있어야 합니다. `image`는 대표 이미지이고, 없으면 두 줄을 지웁니다.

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

머리말 아래에 본문을 쓰고 **Commit changes**를 누르면 올라갑니다. 몇 분 뒤 블로그에 나옵니다.

## 안내 상자

`>` 뒤에 글을 쓰고, 바로 아래 줄에 종류를 적습니다. `tip`, `info`, `warning`, `danger`가 있습니다.

```markdown
> 도움이 되는 말
{: .prompt-tip }
```

> 도움이 되는 말
{: .prompt-tip }

> 알아 둘 것
{: .prompt-info }

> 조심할 것
{: .prompt-warning }

> 하면 안 되는 것
{: .prompt-danger }

## 링크

{% raw %}
```markdown
[내 블로그의 다른 글]({{site.url}}/posts/getting-started/)
[새 창으로 열리는 링크](https://github.com){: target="_blank" }
```
{% endraw %}

[내 블로그의 다른 글]({{site.url}}/posts/getting-started/)은 보던 창에서 열립니다. 주소 뒤에 `{: target="_blank" }`를 붙이면 [새 창으로 열리는 링크](https://github.com){: target="_blank" }가 되고 옆에 아이콘이 나옵니다.

## 다른 언어로 옮기기

글 옆에 번역 파일을 두면, 방문자가 언어를 바꿨을 때 그 글도 바뀝니다. 이름은 `2026-12-22-writing-posts.en.md`처럼 끝에 언어(`en`, `ja`)를 붙입니다. 번역이 없는 글은 원본 그대로 보입니다.

```yaml
---
title: "Writing posts"
description: "File names, front matter and common syntax"
---
```

카테고리, 태그, 날짜는 원본을 따릅니다. 대표 이미지도 적지 않으면 원본의 것을 씁니다. 영어 글의 주소는 `/en/posts/writing-posts/`입니다. 글 관리에서 원본을 지우거나 주소를 바꾸면 번역도 함께 바뀝니다. 번역을 쓰고 고치는 것은 파일로 합니다.

카테고리와 태그 이름은 [site.ts]({{site.repo}}/blob/main/src/config/site.ts){: target="_blank" }의 `names`에 한 번만 적으면 모든 글에서 바뀝니다.

## 고정하거나 감추기

머리말에 한 줄을 더합니다.

| 적는 것 | 하는 일 |
| :-- | :-- |
| `pin: true` | 홈 맨 위에 고정 |
| `done: false` | 글은 열리지만 홈 목록에서 빠짐 |
| `published: false` | 블로그에 만들지 않음 |

`published: false`로 감춘 글도 저장소가 공개라면 GitHub에서는 보입니다.
