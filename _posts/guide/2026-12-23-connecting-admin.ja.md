---
title: "記事の管理を接続する"
description: "ブラウザーで記事を書いてアップロードできるように、GitHub アプリとログインサーバーを作る手順"
---

記事の管理(`/admin/`)を接続すると、ブラウザーやスマートフォンで記事を書いてアップロードできます。接続しなくてもブログはそのまま動き、記事は `_posts` フォルダーにファイルで書けます。

GitHub アカウントと、無料の [Cloudflare](https://dash.cloudflare.com){: target="_blank" } アカウントが必要です。先にブログを[公開してから]({{site.url}}/posts/getting-started/)始めます。

> 接続する前に試したいときは、自分のパソコンで `npm run dev` を実行して `http://localhost:4871/admin/` を開きます。
{: .prompt-tip }

## 1. GitHub アプリを作る

記事の管理が、自分のブログのリポジトリにだけ記事をアップロードできるように許可する段階です。

[GitHub アプリを作る画面](https://github.com/settings/apps/new){: target="_blank" }を開いて、次のように入力します。書いていない項目はそのままにします。

| 項目 | 入れる値 |
| :-- | :-- |
| GitHub App name | 好きな名前。ほかの人が使っている名前は使えません |
| Homepage URL | 自分のブログのアドレス |
| Callback URL | 空のままにします。手順 2 で書きます |
| Webhook → Active | オフにします |
| Repository permissions → Contents | **Read and write** (記事をアップロードします) |
| Repository permissions → Actions | **Read-only** (ブログができあがったか確認します) |
| Where can this GitHub App be installed? | **Only on this account** |

**Create GitHub App** を押すと、アプリの設定画面が表示されます。

1. **Client ID** をメモします。その上にある App ID とは違う値です。
2. 左のメニューの **Install App** で、自分のアカウントの横にある **Install** を押します。
3. **Only select repositories** を選び、ブログのリポジトリを 1 つだけ選びます。

アプリの設定画面は手順 2 でまた使います。[自分の GitHub アプリの一覧](https://github.com/settings/apps){: target="_blank" }で **Edit** を押すと開きます。

## 2. ログインサーバーを用意する

GitHub アプリの秘密の値は、ブログには置けません。秘密の値を代わりに預かり、ログインだけを確認する小さなサーバーを Cloudflare に置きます。

### サーバーを作る

1. Cloudflare の **Workers & Pages** で **Create application** を押し、**Hello World** で始めます。
2. 名前を決めて **Deploy** を押します。`https://名前.アカウント.workers.dev` のようなアドレスができます。このアドレスをメモします。
3. **Edit code** を押して、入っているコードをすべて消します。
4. 自分のリポジトリの `login-worker/worker.js` の内容をすべてコピーして貼り付け、**Deploy** を押します。

### アプリとサーバーをつなぐ

1\. GitHub アプリの設定画面で、**Callback URL** にサーバーのアドレスと `/callback` を書いて保存します。

```text
https://名前.アカウント.workers.dev/callback
```

2\. 同じ画面の **Client secrets** で **Generate a new client secret** を押します。秘密の値はこのとき一度だけ表示されます。画面を閉じずに次へ進みます。

3\. Cloudflare でサーバーの **Settings → Variables and Secrets** を開き、4 つの値を入れて **Deploy** を押します。種類は最後のものだけが **Secret** で、残りは **Text** です。

| 名前 | 値 |
| :-- | :-- |
| `BLOG` | ブログのアドレス。最後に `/` を付けません |
| `CLIENT_ID` | 手順 1 でメモした Client ID |
| `OWNER_ID` | 自分の GitHub の番号 |
| `GITHUB_CLIENT_SECRET` | いま作った秘密の値 |

自分の GitHub の番号は、`https://api.github.com/users/自分のID` を開くと表示される `id` の数字です。この番号のアカウントだけが記事の管理に入れます。

> 秘密の値は、リポジトリのファイル、Issue、チャットのどこにも書きません。誤って残してしまったら、GitHub アプリの設定画面でその値を削除し、新しく作ります。
{: .prompt-danger }

4\. サーバーのアドレスをブラウザーで開きます。次のように表示されたら準備完了です。`ready` が `false` なら、4 つの値のうち足りないものがあります。

```json
{ "ok": true, "ready": true }
```

## 3. 設定ファイルに書く

`src/config/login.json` の空の引用符の中に 2 つの値を入れます。どちらも公開して問題のない値です。

```json
{
  "loginServer": "https://名前.アカウント.workers.dev",
  "clientId": "メモした Client ID"
}
```
{: file="src/config/login.json" }

`main` にコミットしてデプロイが終わったら、ブログのアドレスの後ろに `/admin/` を付けて開きます。**GitHub でログイン**を押して記事の一覧が表示されたら完了です。

## うまくいかないとき

| 表示されるもの | 確認するところ |
| :-- | :-- |
| GitHub の画面に `redirect_uri` のエラー | GitHub アプリの Callback URL がサーバーのアドレス + `/callback` になっているか |
| ログインしてもログイン画面に戻る | `CLIENT_ID` と `GITHUB_CLIENT_SECRET` |
| このアカウントでは入れません | `OWNER_ID` がログインしたアカウントの番号か |
| **ブログの持ち主か確認**で失敗 | `BLOG` がいま開いているブログのアドレスと同じか、サーバーの `ready` が `true` か |
| **記事の一覧を読み込む**で失敗 | GitHub アプリをブログのリポジトリにインストールしたか |
| GitHub が保存を拒否しました | アプリの Contents 権限、`main` に直接コミットできないようにしていないか |

アプリの権限を後で変えると、GitHub がもう一度承認を求めます。**Install App → 歯車**で承認すると、変えた権限が有効になります。

## 後で変わるとき

- **ブログのアドレスを変えたとき**: Cloudflare の `BLOG` も新しいアドレスに変えます。
- **新しいバージョンに更新するとき**: デプロイの設定ファイルが変わるバージョンでだけ、アプリに **Workflows** 権限も必要です。そのときは記事の管理がお知らせします。
- **使うのをやめるとき**: `login.json` の `loginServer` と `clientId` を空にして、GitHub アプリと Cloudflare のサーバーを削除します。ブログと記事はそのままです。
