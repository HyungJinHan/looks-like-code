# [looks-like-code](https://template.hyungjinhan.com)

**English** · [한국어](#한국어)

A Next.js blog template that looks like VS Code. Write posts in Markdown and publish them on GitHub Pages for free.

![looks-like-code, a blog template that looks like a code editor](assets/img/share.png)

- An editor-style layout with an explorer, tabs, a status bar and a terminal, on desktop and mobile
- Eight color themes (One, GitHub, Dracula, Catppuccin, Solarized, Tokyo Night, Gruvbox, Everforest), each in light and dark
- Search, categories, tags, RSS, a sitemap and link previews
- Code highlighting, math and Mermaid diagrams
- An interface in Korean, English and Japanese, and posts you can translate
- A post manager that lets you write posts, change settings and install new versions from a browser or a phone, once you connect it (optional)
- Comments, view counts and ads (optional)

**[See it live](https://template.hyungjinhan.com)** · **[Try the post manager](https://template.hyungjinhan.com/admin/)** without signing in

> The site opens in Korean. Open the settings (the gear icon) to switch to English.

## Get started

1. Click **Use this template → Create a new repository** at the top of this page. Name it `your-id.github.io` to use that as your address, or something like `blog` to get `your-id.github.io/blog`.
2. In the new repository, go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. Go to **Actions → Build and Deploy → Run workflow**. Your blog opens in a few minutes.
4. Change the title and description in [blog.config.json](blog.config.json) and commit. To show the interface in English first, move `"en"` to the front of `site.languages`. The sample posts then show in Korean, so replace them with your own.

The guides walk you through each step.

- [New here? Start with this post](https://template.hyungjinhan.com/en/posts/what-you-can-do/). Everything you can do, in one place
- [Make it your blog](https://template.hyungjinhan.com/en/posts/getting-started/)
- [Connect the post manager](https://template.hyungjinhan.com/en/posts/connecting-admin/). Write and publish from your browser
- [Add a domain, comments and ads](https://template.hyungjinhan.com/en/posts/domain-and-features/)
- [Update to a new version](https://template.hyungjinhan.com/en/posts/updating/)

## Run it on your computer

You need Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:4871. You can try the post manager (`/admin/`) without signing in. Uploading there does not change your files or GitHub.

To see exactly what will be deployed, run `npm run preview` and open http://localhost:4872.

## What to change

All blog settings are in one file at the top of the repository, [blog.config.json](blog.config.json). VS Code describes each setting (in Korean), and if a value is wrong, the deployment stops and tells you which one.

| Key | What it holds | Where to change it in the post manager |
| :-- | :-- | :-- |
| `site` | Title, description, address, interface languages, posts per page | Blog settings (title, description, languages) |
| `profile` | Name, job, tagline, email, links | About |
| `images` | Profile photo, favicon, share image | About, Blog settings |
| `features` | Comments, view counts, ads, Google site verification | Blog settings |
| `admin` | The two values that connect the post manager. Never put secrets here | |
| `license` | The license of your posts | |
| `names` | Translated names of categories and tags | |

You can usually leave `site.url` empty. The address connected to GitHub Pages is used automatically.

Everything else is here.

| Location | What it holds |
| :-- | :-- |
| [about.md](about.md) | The text of the About page. You can also change it in **About** in the post manager |
| [src/locales](src/locales) | English and Japanese text for menus and buttons. The Korean text is the key |
| [assets/img](assets/img) | Profile photo |
| [src/static](src/static) | Files served as they are from the root of your address, such as search engine verification files |
| [_posts](_posts) | Posts. The ones included are examples, so you can delete them all. `post.en.md` and `post.ja.md` are translations of `post.md` |
| [login-worker/worker.js](login-worker/worker.js) | The login server for the post manager. You paste this code into Cloudflare |

[template.ts](src/config/template.ts) and [contact-worker](contact-worker) are used for the template's update notices and contact form, so you can leave them alone.

## License

The code is [MIT](LICENSE) licensed. Parts taken from other projects are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

# 한국어

[English](#looks-like-code) · **한국어**

코드 편집기를 닮은 Next.js 블로그 템플릿입니다. 글은 마크다운으로 쓰고 GitHub Pages에 무료로 올립니다.

- 탐색기, 탭, 상태 표시줄, 터미널이 있는 화면. PC와 휴대폰
- 색 테마 여덟 가지, 밝은 화면과 어두운 화면. 추천은 One Dark이고, 근거는 개발자 본인의 취향입니다
- 검색, 카테고리, 태그, RSS, 사이트맵, 공유 미리보기
- 코드 강조, 수식, Mermaid 그래프
- 한 번 연동하면 브라우저와 휴대폰에서 글을 쓰고, 설정을 바꾸고, 새 버전을 버튼으로 받는 글 관리 (선택 사항)
- 댓글, 조회수, 광고 (선택 사항)

## 시작하기

1. 이 페이지 위쪽의 **Use this template → Create a new repository**를 누릅니다. 이름을 `내아이디.github.io`로 지으면 그대로 주소가 되고, `blog`처럼 지으면 `내아이디.github.io/blog`가 됩니다.
2. 새 저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 고릅니다.
3. **Actions → Build and Deploy → Run workflow**를 누릅니다. 몇 분 뒤 블로그가 열립니다.
4. [blog.config.json](blog.config.json)에서 제목과 소개를 바꾸고 커밋합니다.

자세한 순서는 설명 사이트에 있습니다.

- [처음이라면 이 글부터](https://template.hyungjinhan.com/posts/what-you-can-do/). 할 수 있는 것을 한곳에 모았습니다
- [내 블로그로 바꾸기](https://template.hyungjinhan.com/posts/getting-started/)
- [글 관리 체험](https://template.hyungjinhan.com/admin/). 로그인하지 않고 바로 써 봅니다
- [글 관리 연결하기](https://template.hyungjinhan.com/posts/connecting-admin/). 브라우저에서 글을 쓰고 올립니다
- [도메인, 댓글, 광고 붙이기](https://template.hyungjinhan.com/posts/domain-and-features/)
- [새 버전으로 바꾸기](https://template.hyungjinhan.com/posts/updating/)

## 내 컴퓨터에서 보기

Node.js 22 이상이 필요합니다.

```bash
npm ci
npm run dev
```

http://localhost:4871 에서 봅니다. 글 관리(`/admin/`)는 로그인하지 않고 써 볼 수 있습니다. 업로드해도 파일과 GitHub는 바뀌지 않습니다.

배포할 때와 똑같은 결과를 보려면 `npm run preview`를 실행하고 http://localhost:4872 를 엽니다.

## 바꾸는 곳

블로그의 설정은 모두 맨 위 폴더의 [blog.config.json](blog.config.json) 하나에 있습니다. VS Code에서 열면 항목마다 설명이 나오고, 잘못 적으면 배포가 멈추고 어느 항목인지 알려 줍니다.

| 항목 | 내용 | 글 관리에서 바꾸는 곳 |
| :-- | :-- | :-- |
| `site` | 제목, 소개, 주소, 화면의 언어, 한 쪽에 보일 글의 수 | 블로그 설정(제목, 소개, 언어) |
| `profile` | 이름, 직업, 한 줄 소개, 이메일, 링크 | 정보 |
| `images` | 프로필 사진, 파비콘, 공유 그림 | 정보, 블로그 설정 |
| `features` | 댓글, 조회수, 광고, 구글 검색 확인 | 블로그 설정 |
| `admin` | 글 관리를 연결할 때 적는 두 값. 비밀 값은 적지 않습니다 | |
| `license` | 글의 라이선스 | |
| `names` | 카테고리와 태그의 번역 | |

`site.url`은 보통 비워 둡니다. GitHub Pages에 연결한 주소를 저절로 씁니다.

나머지는 여기에 있습니다.

| 위치 | 내용 |
| :-- | :-- |
| [about.md](about.md) | 정보 화면의 글. 글 관리의 **정보**에서도 바꿉니다 |
| [src/locales](src/locales) | 메뉴와 버튼의 영어, 일본어 문구. 한국어 문구가 그대로 열쇠입니다 |
| [assets/img](assets/img) | 프로필 사진 |
| [src/static](src/static) | 검색 엔진 확인 파일처럼 주소 맨 앞에 그대로 올릴 파일 |
| [_posts](_posts) | 글. 들어 있는 글은 예시이니 모두 지워도 됩니다. `글.en.md`와 `글.ja.md`는 그 글의 번역입니다 |
| [login-worker/worker.js](login-worker/worker.js) | 글 관리의 로그인 서버. Cloudflare에 붙여 넣는 코드입니다 |

[template.ts](src/config/template.ts)와 [contact-worker](contact-worker)는 템플릿의 새 버전 알림과 문의하기에 쓰는 것이라 고치지 않아도 됩니다.

## 라이선스

코드는 [MIT](LICENSE)입니다. 다른 프로젝트에서 가져온 부분은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 적었습니다.
