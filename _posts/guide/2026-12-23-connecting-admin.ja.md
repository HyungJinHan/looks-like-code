---
title: "記事の管理を接続する"
description: "ブラウザーで記事を書いてアップロードできるように、ログインサーバーと GitHub アプリを作る手順"
---

記事の管理(`/admin/`)を接続すると、ブラウザーやスマートフォンで記事を書いてアップロードできます。接続しなくても、ブログはそのまま使えます。接続すると何が楽になるのかは、[はじめての方はこの記事から]({{site.url}}/posts/what-you-can-do/)にまとめました。

## 始める前に

必要なものは 2 つです。

- **GitHub アカウントと [Cloudflare](https://dash.cloudflare.com){: target="_blank" } アカウント**。どちらも無料です。
- **インターネットで開ける自分のブログ**。まだない場合は、先に[自分のブログに変える]({{site.url}}/posts/getting-started/)を行います。

> 自分のドメインを使うつもりなら、[先にドメインをつなぎます]({{site.url}}/posts/domain-and-features/)。この後ブログのアドレスを 2 回書くので、後でアドレスを変えると書き直すことになります。
{: .prompt-info }

進めていくと、コピーする値がいくつか出てきます。点線の欄に貼り付けると画面の下の**メモ**にたまり、必要なときにそこからもう一度コピーできます。まず、自分のブログのアドレスが正しいか確認します。

<div data-memo="blog"></div>

## 1. ログインサーバーを作る

ログインを確認する小さなサーバーです。Cloudflare に作ります。

1. [Cloudflare](https://dash.cloudflare.com){: target="_blank" } の **Workers & Pages** で **Create application** を押し、**Hello World** で始めます。
2. `blog-login` のような名前を付けて **Deploy** を押します。
3. `https://blog-login.アカウント.workers.dev` のようなアドレスができます。コピーして下の欄に貼り付けます。
   <div data-memo="server" data-step="1" data-example="https://blog-login.アカウント.workers.dev"></div>
4. **Edit code** を押して、入っているコードをすべて消します。
5. [worker.js]({{site.repo}}/blob/main/login-worker/worker.js){: target="_blank" } を開いて、コードの右上のコピーボタンを押します。
6. Cloudflare に戻って貼り付け、**Deploy** を押します。

## 2. GitHub アプリを作る

記事の管理が、自分のブログのリポジトリに記事をアップロードできるように許可するアプリです。[GitHub アプリを作る画面](https://github.com/settings/apps/new){: target="_blank" }を開いて、次の項目だけ入力します。残りはそのままにします。

| 項目 | 入れる値 |
| :-- | :-- |
| GitHub App name | 好きな名前。ほかの人が使っている名前は使えません |
| Homepage URL | メモのブログのアドレス |
| Redirect URI | 下のボックスのアドレス |
| Webhook の Active | チェックを外します |
| Repository permissions の Contents | **Read and write** |
| Repository permissions の Actions | **Read-only** |
| Where can this GitHub App be installed? | **Only on this account** |

Redirect URI には、これをコピーして入れます。ログインサーバーのアドレスの後ろに `/callback` を付けたものです。欄が見えないときは **Add redirect URI** を押します。

```text
https://blog-login.アカウント.workers.dev/callback
```

**Create GitHub App** を押すと、アプリの設定画面が表示されます。左のメニューで 2 つのことをします。

1. **Install App**: 自分のアカウントの横の **Install** を押し、**Only select repositories** でブログのリポジトリだけを選びます。
2. **Credentials**: **Client ID** をコピーして下の欄に貼り付けます。`Iv` で始まる値です。数字だけの App ID ではありません。
   <div data-memo="clientId" data-step="2" data-example="手順 2 の Client ID"></div>

この画面は閉じずにそのままにします。閉じてしまったら、[自分の GitHub アプリ](https://github.com/settings/apps){: target="_blank" }で **Edit** を押します。

## 3. サーバーに値を入れる

Cloudflare で手順 1 のサーバーを開き、**Settings → Variables and Secrets** に 4 つの値を入れます。

| 名前 | 種類 | 値 |
| :-- | :-- | :-- |
| `BLOG` | Text | メモのブログのアドレス。最後に `/` を付けません |
| `CLIENT_ID` | Text | メモの Client ID |
| `OWNER_ID` | Text | 自分の GitHub 番号 |
| `GITHUB_CLIENT_SECRET` | **Secret** | 秘密の値(Client secret) |

**自分の GitHub 番号**は、GitHub がアカウントごとに付けた数字です。GitHub の画面には表示されません。次のアドレスを開くと、`"id"` の横に表示されます。アドレスが `自分のID` のままなら、自分の GitHub の ID に変えて開きます。`"login"` が自分の ID かどうかも確認します。

```text
https://api.github.com/users/自分のID
```

<div data-memo="number" data-step="3" data-account="自分のID"></div>

この番号のアカウントだけが、記事の管理に入れます。

**秘密の値**は、GitHub アプリの **Credentials → Client secret** で **Generate a new client secret** を押すと表示されます。一度しか表示されないので、すぐにコピーして Cloudflare に貼り付けます。

4 つとも入れたら **Deploy** を押し、メモのログインサーバーのアドレスをブラウザーで開きます。

| 表示されるもの | 意味 |
| :-- | :-- |
| `"ready": true` | 準備完了です。手順 4 に進みます |
| `"ready": false` | 4 つのうち、足りないものか名前が違うものがあります |
| `Hello World` | 手順 1 のコードの貼り付けができていません |

> 秘密の値は、リポジトリのファイル、Issue、チャットのどこにも書きません。誤って残してしまったら、**Credentials** でその値を削除し、新しく作ります。
{: .prompt-danger }

## 4. ブログに書く

[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } を開いて、右上の鉛筆ボタンを押します。`admin` を探して、引用符の中にログインサーバーのアドレスと Client ID を書きます。どちらも公開して問題のない値です。

```json
"admin": {
  "loginServer": "https://blog-login.アカウント.workers.dev",
  "clientId": "手順 2 の Client ID"
},
```
{: file="blog.config.json" }

**Commit changes** を押すと保存され、ブログが新しく作られます。[進み具合]({{site.repo}}/actions){: target="_blank" }が緑色になったら終わりです。

ブログのアドレスの後ろに `/admin/` を付けて開き、**GitHub でログイン**を押します。記事の一覧が表示されたら成功です。

> 接続する前に試したいときは、[説明サイトの記事の管理のお試し](https://template.hyungjinhan.com/admin/){: target="_blank" }を開きます。自分の記事で試すには、自分のパソコンで `npm run dev` を実行して `http://localhost:4871/admin/` を開きます。
{: .prompt-tip }

## うまくいかないとき

| 表示されるもの | 確認するところ |
| :-- | :-- |
| GitHub の画面に `redirect_uri` のエラー | GitHub アプリの Redirect URI がサーバーのアドレス + `/callback` になっているか |
| ログインしてもログイン画面に戻る | `CLIENT_ID` と `GITHUB_CLIENT_SECRET` |
| このアカウントでは入れません | `OWNER_ID` がログインしたアカウントの番号か |
| **ブログの持ち主か確認**で失敗 | `BLOG` がいま開いているブログのアドレスと同じか、サーバーの `ready` が `true` か |
| **記事の一覧を読み込む**で失敗 | GitHub アプリをブログのリポジトリにインストールしたか |
| GitHub が保存を拒否しました | アプリの Contents 権限、`main` に直接コミットできないようにしていないか |

アプリの権限を後で変えると、GitHub がもう一度承認を求めます。**Install App → 歯車**で承認すると、変えた権限が有効になります。

## 後で変わるとき

- **ブログのアドレスを変えたとき**: Cloudflare の `BLOG` も新しいアドレスに変えます。
- **新しいバージョンに更新するとき**: デプロイの設定ファイルが変わるバージョンでだけ、アプリに **Workflows** 権限も必要です。そのときは記事の管理がお知らせします。
- **使うのをやめるとき**: `blog.config.json` の `loginServer` と `clientId` を空にして、GitHub アプリと Cloudflare のサーバーを削除します。ブログと記事はそのままです。
