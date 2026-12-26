---
title: "自分のブログに変える"
description: "リポジトリを作り、インターネットに公開し、タイトルを変えるまで"
---

手順 1 から 3 までで、自分のブログが開きます。自分のドメインはなくても構いません。残りは必要なときに読みます。

この記事はサンプルです。読み終わったら、記事の管理の記事一覧で**すべて非公開に**を押してあとで読み返せるようにするか、**すべて削除**を押します。記事の管理を接続していなければ、`_posts` フォルダーのファイルをすべて削除して、自分の記事を書きます。

## 1. リポジトリを作る

[テンプレートのリポジトリ](https://github.com/HyungJinHan/looks-like-code){: target="_blank" }で **Use this template → Create a new repository** を押します。**Public** を選び、名前は使うアドレスに合わせて決めます。

| 使うアドレス | リポジトリの名前 |
| :-- | :-- |
| 無料のアドレス `https://自分のID.github.io` | `自分のID.github.io` |
| 無料のアドレス `https://自分のID.github.io/blog` | `blog` など自由 |
| 自分のドメイン `https://blog.example.com` | 自由 |

> 1 つだけ作るなら、最初のものをおすすめします。アドレスが短く、AdSense の `ads.txt` のようにアドレスのすぐ後ろに置くファイルも使えます。
{: .prompt-tip }

## 2. インターネットに公開する

1. 自分のリポジトリの **Settings → Pages** で、**Source** を **GitHub Actions** に変えます。自分のドメインを使う場合は、ここで[ドメインをつないで]({{site.url}}/posts/domain-and-features/)から戻ってきます。
2. リポジトリの上の **Actions** で、左の **Build and Deploy** を選んで **Run workflow** を押します。
3. 数分後に緑色になったら、ブログのアドレスを開きます。

リポジトリを作った直後に失敗した記録が 1 つあることがあります。1 をする前に一度動いたものなので、そのままで構いません。

## 3. タイトルと紹介を変える

[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } を開いて、右上の鉛筆ボタンを押します。いちばん上のタイトルと紹介を直して **Commit changes** を押すと保存され、数分後にブログが変わります。ほかのファイルを直すときも同じです。

```json
"site": {
  "title": "私のブログ",
  "description": "検索結果に表示される紹介",
```
{: file="blog.config.json" }

カンマや引用符が抜けると、ブログは変わりません。[進み具合]({{site.repo}}/actions){: target="_blank" }の失敗した記録に、直す項目が表示されます。

ブログの設定は、すべてこのファイルにあります。

| 変えるもの | 項目 |
| :-- | :-- |
| タイトル、紹介、言語、1 ページに表示する記事の数 | `site` |
| 名前、職業、一言紹介、リンク、メール | `profile` |
| プロフィール写真、ファビコン、共有画像 | `images` |
| コメント、閲覧数、広告、Google と NAVER の検索の確認 | `features` |
| 記事の管理の接続 | `admin` |
| 記事のライセンス | `license` |
| カテゴリーとタグの翻訳 | `names` |

プロフィール画面の文章は [about.md]({{site.repo}}/blob/main/about.md){: target="_blank" } に書きます。記事の管理を接続すると、`site`、`profile`、`images`、`features` は画面でも直せます。どちらで直しても、同じファイルが変わります。

詳しくは[プロフィール画面と写真を変える]({{site.url}}/posts/profile-and-images/)にあります。

## 4. 記事の管理を接続する

ブラウザーで記事を書いてアップロードするには、[記事の管理を接続]({{site.url}}/posts/connecting-admin/)します。接続しない場合は、`_posts` フォルダーに[ファイルで記事を書きます]({{site.url}}/posts/writing-posts/)。

## 色のテーマを選ぶ

左下の歯車で、4 つの色のテーマと明るさを選びます。スマートフォンでは下の**設定**ボタンです。選んだものは、そのブラウザーにだけ保存されます。

> いちばんおすすめのテーマは **One Dark** です。客観的な根拠を探しましたが、開発者本人の好み以外にはありませんでした。**One** と**ダーク**を選びます。
{: .prompt-tip }

## 言語を選ぶ

メニューとボタンは、韓国語、英語、日本語で表示できます。記事は、横に翻訳ファイルを置いたものだけが変わります。最初に表示する言語は、先頭に書いたものです。

```json
"languages": ["ja", "ko", "en"],
```
{: file="blog.config.json" }

1 つだけ残すと、言語を選ぶメニューは消えます。

カテゴリーとタグの名前は、[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } の `names` に書いたものだけが変わります。

```json
"names": {
  "글쓰기": { "en": "Writing", "ja": "書き方" },
```
{: file="blog.config.json" }

## 必要なときに使う機能

コメント、閲覧数、広告はオフになっています。記事の管理の**ブログの設定**か [blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } でオンにします。オフの機能は外部サイトを呼び出しません。オンにする方法と自分のドメインをつなぐ方法は、[ドメイン、コメント、広告を付ける]({{site.url}}/posts/domain-and-features/)にあります。
