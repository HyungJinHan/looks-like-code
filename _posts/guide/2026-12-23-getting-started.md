---
title: "내 블로그로 바꾸기"
description: "저장소를 만들고, 제목과 주소를 바꾸고, GitHub Pages에 올리기까지"
date: 2026-12-23 12:00:00 +0900
categories: [사용법, 시작하기]
tags: [github-pages, 설정]
pin: true
---

이 글은 예시입니다. 다 읽은 뒤에는 글 관리의 **예시 글 모두 지우기**를 누르거나, `_posts` 폴더 안의 파일을 모두 지우고 내 글을 쓰면 됩니다.

## 저장소 만들기

GitHub에서 **Use this template**을 눌러 새 저장소를 만듭니다. 도메인을 따로 쓰지 않는다면 저장소 이름을 `내아이디.github.io`로 짓습니다.

> `내아이디.github.io/blog`처럼 주소 뒤에 폴더가 붙는 곳에서는 화면이 깨집니다.
{: .prompt-warning }

## 제목과 주소 바꾸기

주소는 `src/config/site.ts`에서 바꿉니다.

```ts
url: "https://내아이디.github.io",
```
{: file="src/config/site.ts" }

제목과 소개는 `src/config/blog.json`에 있습니다. 화면, 검색 결과, RSS, 터미널에 모두 반영됩니다. 글 관리를 연결한 뒤에는 **블로그 설정**에서 바꿔도 됩니다.

```json
"title": "내 블로그",
"description": "검색 결과에 나오는 소개",
```
{: file="src/config/blog.json" }

| 바꿀 것 | 파일 |
| :-- | :-- |
| 이름, 직업, 링크, 이메일 | `src/config/profile.json` |
| 정보 화면의 글 | `src/config/about.md` |
| 로고, 프로필 사진 | `assets/img/` |
| 공유 그림, 파비콘 | 글 관리의 **블로그 설정** |

자세한 것은 [정보 화면과 로고 바꾸기]({{site.url}}/posts/profile-and-images/)에 있습니다.

## 색 테마 고르기

왼쪽 아래 톱니바퀴에서 색 테마 네 가지와 밝기를 고릅니다. 휴대폰에서는 아래쪽 **설정** 버튼입니다. 고른 것은 그 브라우저에만 저장됩니다.

> 가장 추천하는 테마는 **One Dark**입니다. 객관적인 근거를 찾아봤지만, 개발자 본인의 취향 말고는 없었습니다. **One**과 **어둡게**를 고르면 됩니다.
{: .prompt-tip }

## 언어 고르기

메뉴와 버튼은 한국어, 영어, 일본어로 볼 수 있습니다. 글은 옆에 번역 파일을 둔 것만 바뀝니다. 처음 보일 언어는 맨 앞에 적은 것입니다.

```json
"languages": ["ko", "en", "ja"],
```
{: file="src/config/blog.json" }

하나만 남기면 언어를 고르는 메뉴가 사라집니다.

카테고리와 태그 이름은 `src/config/site.ts`의 `names`에 적은 것만 바뀝니다.

```ts
글쓰기: { en: "Writing", ja: "書き方" },
```
{: file="src/config/site.ts" }

## 올리기

저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 고릅니다. 그다음 `main`에 커밋하면 검사와 빌드를 거쳐 블로그가 바뀝니다.

## 글 관리 연결하기

브라우저에서 글을 쓰고 올리려면 [글 관리를 연결]({{site.url}}/posts/connecting-admin/)합니다. 연결하지 않으면 글은 `_posts` 폴더에 [파일로 씁니다]({{site.url}}/posts/writing-posts/).

## 골라 쓰는 기능

댓글, 조회수, 광고는 꺼져 있습니다. 글 관리의 **블로그 설정**이나 `src/config/blog.json`에서 켭니다. 꺼 둔 기능은 바깥 사이트를 부르지 않습니다. 켜는 방법과 내 도메인을 연결하는 방법은 [도메인, 댓글, 광고 붙이기]({{site.url}}/posts/domain-and-features/)에 있습니다.
