---
title: "ドメイン、コメント、広告を付ける"
description: "自分のドメインをつなぎ、コメント、閲覧数、広告、検索エンジンを選んで使う方法"
---

必要なものだけで構いません。何もしなくてもブログは問題なく動きます。

## 自分のドメインをつなぐ

ドメインを買った場合だけ行います。なければ、GitHub がくれる無料のアドレスをそのまま使います。

### 1. ドメイン側に書く

ドメインを買ったところの **DNS 設定**を開きます。Cloudflare で管理している場合は、ドメインを押して **DNS → Records** に進みます。使うアドレスに合うものを 1 つだけ入れます。

**`blog.example.com` のように前に名前が付くアドレス**には、1 行入れます。リポジトリの名前が何でも、値は `自分のID.github.io` です。

| 種類 | 名前 | 値 |
| :-- | :-- | :-- |
| CNAME | `blog` | `自分のID.github.io` |

**`example.com` のように前に何も付かないアドレス**には、4 行入れます。

| 種類 | 名前 | 値 |
| :-- | :-- | :-- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Cloudflare では、**Proxy status** を **DNS only**(灰色の雲)にします。

### 2. GitHub 側に書く

1. リポジトリの **Settings → Pages → Custom domain** に使うアドレスを書いて **Save** を押します。前に `https://` は付けません。
2. **Actions → Build and Deploy → Run workflow** を押して、もう一度デプロイします。ブログが新しいアドレスを読み取ります。
3. **Settings → Pages** の **Enforce HTTPS** をオンにします。まだ押せないときは証明書を作っているところなので、後でオンにします。オンにしなくてもブログは開きますが、オンにするといつも安全なアドレス(`https`)で開きます。

確認には普通は数分、長いと 1 日かかります。その間は警告が表示されることがあります。

記事の管理をすでに接続している場合は、Cloudflare のログインサーバーの `BLOG` も新しいアドレスに変えます。

> 4 行の値は変わることがあるので、[GitHub の案内](https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site){: target="_blank" }も一緒に確認します。
{: .prompt-info }

## 必要な機能をオンにする

記事の管理の**ブログの設定**でオンとオフを切り替えます。直したものは、**変更**で**適用する**を押すとブログに反映されます。

### コメント

[giscus](https://giscus.app/ja){: target="_blank" } を使います。コメントは自分のリポジトリの GitHub Discussions にたまり、訪問者は GitHub アカウントで書きます。

1. 公開リポジトリの **Settings → General → Features** で **Discussions** をオンにします。
2. [giscus アプリ](https://github.com/apps/giscus){: target="_blank" }をそのリポジトリにインストールします。
3. [giscus.app](https://giscus.app/ja){: target="_blank" } にリポジトリを書いてカテゴリーを選ぶと、下のほうにコードが表示されます。そのコードをすべてコピーします。
4. **ブログの設定**で**コメント**をオンにして貼り付けます。必要な値はブログが取り出します。

記事との結び付け方、言語、色はブログが自動で決めます。自分のパソコンで見るときは色が違うことがありますが、デプロイすると合います。

### 閲覧数

オンにすると、記事ごとに閲覧数が表示されます。数えるのは [myhits](https://myhits.vercel.app){: target="_blank" } です。ブログや記事のアドレスが変わると、最初から数え直します。使っていたブログのアドレスを変えたときは、`blog.config.json` の `viewCounter` の下に `"viewCounterUrl": "https://前のアドレス",` と書くと、それまでの数を引き継ぎます。

### 広告

Google AdSense の承認を受けた後、**Google AdSense の番号**に `ca-pub-` で始まる番号を書きます。`ads.txt` は自動で作られます。ただし `自分のID.github.io/blog` のように後ろに名前が付くアドレスでは、AdSense はこのファイルを見つけられません。広告が表示される場所は、AdSense の**自動広告**が決めます。記事の管理の画面と、記事の管理にログインしているブラウザーには広告は表示されません。広告の確認はシークレットウィンドウで行ってください。

番号の下の**広告ブロックのお知らせ**をオンにすると、広告をブロックしている訪問者に、このブログだけ許可してほしいと画面の隅で一度だけお願いします。記事は隠さず、閉じると 1 週間は表示されません。記事の管理にログインしているブラウザーには出ません。会社のネットワークなど、ほかの理由で広告がブロックされている訪問者にも表示されることがあります。

### ファイルでオンにする

記事の管理を接続していない場合は、[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } を直接直してコミットします。次はすべてオンにした例です。使わないものは、最初の値(`null`、`false`、`""`)のままにします。

```json
"features": {
  "comments": {
    "repo": "自分のID/自分のID.github.io",
    "repoId": "R_...",
    "category": "Announcements",
    "categoryId": "DIC_..."
  },
  "viewCounter": true,
  "adsenseClient": "ca-pub-0000000000000000",
  "adBlockNotice": true,
  "googleVerification": "確認の値",
  "naverVerification": "確認の値"
},
```
{: file="blog.config.json" }

コメントの 4 つの値は、giscus のコードの `data-repo`、`data-repo-id`、`data-category`、`data-category-id` です。

## 検索に表示されるようにする

サイトマップ(`/sitemap.xml`)と RSS(`/rss.xml`)は自動で作られます。検索エンジンにブログを知らせるだけです。

- **Google**: [Search Console](https://search.google.com/search-console){: target="_blank" } にアドレスを登録します。**HTML タグ**で受け取った行を、**ブログの設定**の **Google 検索の確認**にそのまま貼り付けて適用します。確認できたら、サイトマップのアドレスを送信します。
- **NAVER**(韓国の検索エンジン): [サーチアドバイザー](https://searchadvisor.naver.com){: target="_blank" }にアドレスを登録します。**HTML タグ**で受け取った行を、**ブログの設定**の **NAVER 検索の確認**にそのまま貼り付けて適用します。確認できたら、サイトマップと RSS のアドレスを送信します。

登録してから検索に表示されるまでは、数日から数週間かかります。どれくらい表示され、クリックされたかは、記事の管理の**記事の情報**にある**検索の実績**からすぐに開けます。
