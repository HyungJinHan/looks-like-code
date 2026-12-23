---
title: "글 관리 연결하기"
description: "브라우저에서 글을 쓰고 올릴 수 있게 GitHub 앱과 로그인 서버를 만드는 순서"
date: 2026-12-23 11:30:00 +0900
categories: [사용법, 시작하기]
tags: [글 관리, 설정]
---

글 관리(`/admin/`)를 연결하면 브라우저와 휴대폰에서 글을 쓰고 올릴 수 있습니다. 연결하지 않아도 블로그는 그대로 돌아가고, 글은 `_posts` 폴더에 파일로 쓰면 됩니다.

GitHub 계정과 무료 [Cloudflare](https://dash.cloudflare.com) 계정이 필요합니다. 블로그를 먼저 [올려 둔 다음]({{site.url}}/posts/getting-started/) 시작합니다.

> 연결하기 전에 써 보고 싶으면 내 컴퓨터에서 `npm run dev`를 실행하고 `http://localhost:4871/admin/`을 엽니다.
{: .prompt-tip }

## 1. GitHub 앱 만들기

글 관리가 내 블로그 저장소에만 글을 올릴 수 있게 허락하는 단계입니다.

[GitHub 앱 만들기 화면](https://github.com/settings/apps/new)을 열고 아래처럼 채웁니다. 적지 않은 항목은 그대로 둡니다.

| 항목 | 넣을 값 |
| :-- | :-- |
| GitHub App name | 아무 이름. 다른 사람이 쓰는 이름은 쓸 수 없습니다 |
| Homepage URL | 내 블로그 주소 |
| Callback URL | 비워 둡니다. 2단계에서 적습니다 |
| Webhook → Active | 끕니다 |
| Repository permissions → Contents | **Read and write** (글을 올립니다) |
| Repository permissions → Actions | **Read-only** (블로그가 다 만들어졌는지 봅니다) |
| Where can this GitHub App be installed? | **Only on this account** |

**Create GitHub App**을 누르면 앱의 설정 화면이 나옵니다.

1. **Client ID**를 적어 둡니다. 위에 있는 App ID와 다른 값입니다.
2. 왼쪽 메뉴의 **Install App**에서 내 계정 옆의 **Install**을 누릅니다.
3. **Only select repositories**를 고르고 블로그 저장소 하나만 고릅니다.

앱의 설정 화면은 2단계에서 다시 씁니다. [내 GitHub 앱 목록](https://github.com/settings/apps)에서 **Edit**를 누르면 열립니다.

## 2. 로그인 서버 올리기

GitHub 앱의 비밀 값은 블로그에 둘 수 없습니다. 비밀 값을 대신 맡아 로그인만 확인하는 작은 서버를 Cloudflare에 올립니다.

### 서버 만들기

1. Cloudflare의 **Workers & Pages**에서 **Create application**을 누르고 **Hello World**로 시작합니다.
2. 이름을 정하고 **Deploy**를 누릅니다. `https://이름.내계정.workers.dev` 같은 주소가 생깁니다. 이 주소를 적어 둡니다.
3. **Edit code**를 누르고, 들어 있던 코드를 모두 지웁니다.
4. 내 저장소의 `login-worker/worker.js` 내용을 모두 복사해 붙여 넣고 **Deploy**를 누릅니다.

### 앱과 서버 이어 주기

1\. GitHub 앱의 설정 화면에서 **Callback URL**에 서버 주소와 `/callback`을 적고 저장합니다.

```text
https://이름.내계정.workers.dev/callback
```

2\. 같은 화면의 **Client secrets**에서 **Generate a new client secret**을 누릅니다. 비밀 값은 이때 한 번만 보입니다. 화면을 닫지 않고 다음으로 갑니다.

3\. Cloudflare에서 서버의 **Settings → Variables and Secrets**를 열고 네 가지를 넣은 뒤 **Deploy**를 누릅니다. 종류는 마지막 것만 **Secret**이고 나머지는 **Text**입니다.

| 이름 | 값 |
| :-- | :-- |
| `BLOG` | 블로그 주소. 끝에 `/`를 붙이지 않습니다 |
| `CLIENT_ID` | 1단계에서 적어 둔 Client ID |
| `OWNER_ID` | 내 GitHub 번호 |
| `GITHUB_CLIENT_SECRET` | 방금 만든 비밀 값 |

내 GitHub 번호는 `https://api.github.com/users/내아이디`를 열면 나오는 `id`의 숫자입니다. 이 번호의 계정만 글 관리에 들어올 수 있습니다.

> 비밀 값은 저장소의 파일, 이슈, 채팅 어디에도 적지 않습니다. 실수로 남겼다면 GitHub 앱의 설정 화면에서 그 값을 지우고 새로 만듭니다.
{: .prompt-danger }

4\. 서버 주소를 브라우저로 엽니다. 아래처럼 나오면 준비가 끝났습니다. `ready`가 `false`면 네 가지 가운데 빠진 것이 있습니다.

```json
{ "ok": true, "ready": true }
```

## 3. 설정 파일에 적기

`src/config/admin.ts`의 세 줄을 고칩니다. 모두 공개해도 되는 값입니다.

```ts
loginServer: "https://이름.내계정.workers.dev",
clientId: "적어 둔 Client ID",
repo: "내아이디/내아이디.github.io",
```
{: file="src/config/admin.ts" }

`loginServer`의 끝에도 `/`를 붙이지 않습니다. `main`에 커밋하고 배포가 끝나면 블로그 주소 뒤에 `/admin/`을 붙여 엽니다. **GitHub로 로그인**을 눌러 글 목록이 나오면 다 됐습니다.

## 잘 안 될 때

| 보이는 것 | 확인할 곳 |
| :-- | :-- |
| GitHub 화면에 `redirect_uri` 오류 | GitHub 앱의 Callback URL이 서버 주소 + `/callback`인지 |
| 로그인하면 다시 로그인 화면으로 돌아옴 | `CLIENT_ID`와 `GITHUB_CLIENT_SECRET` |
| 이 계정으로는 들어갈 수 없습니다 | `OWNER_ID`가 로그인한 계정의 번호인지 |
| **블로그 주인인지 확인**에서 실패 | `BLOG`가 지금 연 블로그 주소와 같은지, 서버의 `ready`가 `true`인지 |
| **글 목록 불러오기**에서 실패 | `admin.ts`의 `repo`, 앱을 그 저장소에 설치했는지 |
| GitHub가 저장을 거절했습니다 | 앱의 Contents 권한, `main`에 바로 커밋하지 못하게 막아 두었는지 |

앱의 권한을 나중에 바꾸면 GitHub가 한 번 더 승인하라고 합니다. **Install App → 톱니바퀴**에서 승인해야 바뀐 권한이 적용됩니다.

## 나중에 바뀌는 것

- **블로그 주소를 바꿨을 때**: Cloudflare의 `BLOG`도 새 주소로 바꿉니다.
- **새 버전으로 업데이트할 때**: 배포 설정 파일이 바뀌는 버전에서만 앱에 **Workflows** 권한이 더 필요합니다. 그때 글 관리가 알려 줍니다.
- **그만 쓰고 싶을 때**: `admin.ts`의 `loginServer`와 `clientId`를 비우고, GitHub 앱과 Cloudflare 서버를 지웁니다. 블로그와 글은 그대로입니다.
