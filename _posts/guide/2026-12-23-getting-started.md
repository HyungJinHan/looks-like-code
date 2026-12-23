---
title: "내 블로그로 바꾸기"
description: "저장소를 만들고, 인터넷에 올리고, 제목을 바꾸기까지"
date: 2026-12-23 12:00:00 +0900
categories: [사용법, 시작하기]
tags: [github-pages, 설정]
pin: true
---

1~3번만 하면 내 블로그가 열립니다. 내 도메인은 없어도 됩니다. 나머지는 필요할 때 봅니다.

이 글은 예시입니다. 다 읽은 뒤에는 글 관리의 **예시 글 모두 지우기**를 누르거나, `_posts` 폴더 안의 파일을 모두 지우고 내 글을 쓰면 됩니다.

## 1. 저장소 만들기

[템플릿 저장소](https://github.com/HyungJinHan/looks-like-code){: target="_blank" }에서 **Use this template → Create a new repository**를 누릅니다. **Public**을 고르고, 이름은 쓸 주소에 맞춰 짓습니다.

| 쓸 주소 | 저장소 이름 |
| :-- | :-- |
| 무료 주소 `https://내아이디.github.io` | `내아이디.github.io` |
| 내 도메인 `https://blog.example.com` | 마음대로 |

> 내 도메인 없이 이름을 `blog`처럼 지으면 블로그를 만들지 못하고 멈춥니다.
{: .prompt-warning }

## 2. 인터넷에 올리기

1. 내 저장소의 **Settings → Pages**에서 **Source**를 **GitHub Actions**로 바꿉니다. 내 도메인을 쓴다면 여기서 [도메인을 연결]({{site.url}}/posts/domain-and-features/)하고 돌아옵니다.
2. 저장소 위쪽의 **Actions**에서 왼쪽의 **Build and Deploy**를 고르고 **Run workflow**를 누릅니다.
3. 몇 분 뒤 초록색이 되면 블로그 주소를 엽니다.

저장소를 만들자마자 실패한 기록이 하나 있을 수 있습니다. 1번을 하기 전에 한 번 돌아간 것이니 그대로 두면 됩니다.

## 3. 제목과 소개 바꾸기

[blog.json]({{site.repo}}/blob/main/src/config/blog.json){: target="_blank" }을 열고 오른쪽 위의 연필 버튼을 누릅니다. 제목과 소개를 고치고 **Commit changes**를 누르면 저장되고, 몇 분 뒤 블로그가 바뀝니다. 앞으로 파일을 고칠 때도 똑같이 하면 됩니다.

```json
"title": "내 블로그",
"description": "검색 결과에 나오는 소개",
```
{: file="src/config/blog.json" }

다른 것은 여기에서 바꿉니다.

| 바꿀 것 | 파일 |
| :-- | :-- |
| 이름, 직업, 링크, 이메일 | [profile.json]({{site.repo}}/blob/main/src/config/profile.json){: target="_blank" } |
| 정보 화면의 글 | [about.md]({{site.repo}}/blob/main/src/config/about.md){: target="_blank" } |
| 로고, 프로필 사진 | [assets/img]({{site.repo}}/tree/main/assets/img){: target="_blank" } |
| 공유 그림, 파비콘 | 글 관리의 **블로그 설정** |

자세한 것은 [정보 화면과 로고 바꾸기]({{site.url}}/posts/profile-and-images/)에 있습니다.

## 4. 글 관리 연결하기

브라우저에서 글을 쓰고 올리려면 [글 관리를 연결]({{site.url}}/posts/connecting-admin/)합니다. 연결하지 않으면 글은 `_posts` 폴더에 [파일로 씁니다]({{site.url}}/posts/writing-posts/).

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

카테고리와 태그 이름은 [site.ts]({{site.repo}}/blob/main/src/config/site.ts){: target="_blank" }의 `names`에 적은 것만 바뀝니다.

```ts
글쓰기: { en: "Writing", ja: "書き方" },
```
{: file="src/config/site.ts" }

## 골라 쓰는 기능

댓글, 조회수, 광고는 꺼져 있습니다. 글 관리의 **블로그 설정**이나 [blog.json]({{site.repo}}/blob/main/src/config/blog.json){: target="_blank" }에서 켭니다. 꺼 둔 기능은 바깥 사이트를 부르지 않습니다. 켜는 방법과 내 도메인을 연결하는 방법은 [도메인, 댓글, 광고 붙이기]({{site.url}}/posts/domain-and-features/)에 있습니다.
