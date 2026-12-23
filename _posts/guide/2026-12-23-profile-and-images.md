---
title: "정보 화면과 로고 바꾸기"
description: "이름과 링크, 소개 글, 로고와 파비콘을 내 것으로"
date: 2026-12-23 11:50:00 +0900
categories: [사용법, 시작하기]
tags: [프로필, 설정]
---

## 이름과 링크

`src/config/profile.json`을 고칩니다. 정보 화면, 글쓴이 이름, 검색 결과, 터미널에 함께 쓰입니다.

```json
{
  "avatar": "/assets/img/profile.png",
  "name": "내 이름",
  "job": "프런트엔드 개발자",
  "tagline": "한 줄 소개",
  "links": [{ "name": "", "url": "https://github.com/내아이디" }],
  "email": "me@example.com",
  "contactTitle": "연락처"
}
```
{: file="src/config/profile.json" }

- `links`는 적은 순서대로 버튼이 됩니다. 이름을 비우면 GitHub, LinkedIn처럼 사이트 이름과 아이콘이 알아서 나옵니다.
- `email`을 비우면 이메일 버튼이 나오지 않습니다. 적으면 누구나 볼 수 있습니다.

## 소개 글

`src/config/about.md`에 마크다운으로 씁니다. 글에서 쓰는 문법을 모두 쓸 수 있고, 두 가지가 더 있습니다.

**글 기록**은 언제 글을 썼는지 보여 주는 달력입니다. 원하는 자리에 아래 한 줄을 넣고, 필요 없으면 지웁니다.

{% raw %}
```text
{% include post-calendar.html %}
```
{% endraw %}

**기술 아이콘**은 [skillicons.dev](https://skillicons.dev)의 그림입니다. 주소의 `i=` 뒤에 이름을 쉼표로 이어 적습니다.

```markdown
![TypeScript, React](https://skillicons.dev/icons?i=typescript,react)
```

> [글 관리를 연결]({{site.url}}/posts/connecting-admin/)했다면 **정보** 메뉴에서 이 모두를 화면을 보며 고칠 수 있습니다. 아이콘도 목록에서 고릅니다.
{: .prompt-tip }

## 로고, 파비콘, 공유 그림

`assets/img/`의 파일을 **같은 이름으로** 바꿔 넣으면 됩니다. 크기도 맞추는 것이 좋습니다.

| 파일 | 크기 | 쓰이는 곳 |
| :-- | :-- | :-- |
| `logo.png` | 500×500 | 블로그 로고 |
| `profile.png` | 400×400 | 프로필 사진 |
| `share.png` | 1200×630 | 주소를 메신저에 보낼 때 |
| `favicons/` | 파일마다 다름 | 브라우저 탭, 휴대폰 홈 화면 |

파비콘은 [RealFaviconGenerator](https://realfavicongenerator.net) 같은 곳에서 그림 하나로 한꺼번에 만들 수 있습니다. 만든 뒤에는 `favicons/`에 있던 파일 이름과 같은지 확인합니다.

바꿨는데 옛 그림이 보이면 브라우저나 메신저가 예전 것을 기억하고 있는 것입니다. 시간이 지나면 바뀝니다.
