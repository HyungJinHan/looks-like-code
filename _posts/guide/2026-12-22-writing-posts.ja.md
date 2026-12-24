---
title: "記事の書き方"
description: "ファイル名と先頭の設定、よく使う構文"
---

ファイルで記事を書く方法です。ブラウザーで書く方法は[記事の管理で記事を書く]({{site.url}}/posts/writing-in-admin/)に、写真は[写真と動画を入れる]({{site.url}}/posts/photos-and-videos/)にあります。

## ひと目でわかる記事のしくみ

記事 1 つはファイル 1 つです。次のファイルをアップロードすると、このような記事になります。同じ番号どうしが対応しています。

```markdown
---
title: "最初の記事"
categories: [日記, 開発]
description: "ブログを始めて"
date: 2026-01-01 10:00:00 +0900
image:
  path: /assets/img/share.png
tags: [はじめに, ブログ]
---

今日、**ブログ**を作りました。

## これから書くこと

- 学んだこと
- 作ったもの
```
{: .post-example file="2026-01-01-first-post.md" }

`---` の間は記事の情報を書く**先頭の設定**で、その下が**本文**です。タイトルと説明は、記事の一覧と検索結果にも表示されます。カテゴリーは記事エクスプローラーのフォルダーになり、見出しは目次になります。

## ファイルを作ってアップロードする

1. [_posts に新しいファイルを作る]({{site.repo}}/new/main/_posts){: target="_blank" }を開きます。
2. 名前の欄に、`2026-01-01-first-post.md` のように**日付-アドレス.md** を書きます。アドレスは英語で短くします。
3. 上のファイルをコピーして貼り付け、自分の記事に書き換えます。
4. **Commit changes** を押します。数分後にブログに表示されます。

> GitHub のサイトで行わなくても構いません。VS Code のような IDE やテキストエディターでファイルを作って直し、コミットしてプッシュしても、同じようにアップロードされます。
{: .prompt-info }

`title`、`description`、`categories`、`tags` は必ず必要です。カバー画像がなければ、`image` と `path` の 2 行を削除します。ファイルは `_posts` の中でフォルダーに分けても構いません。

## 案内ボックス

`>` の後ろに文を書き、すぐ下の行に種類を書きます。`tip`、`info`、`warning`、`danger` があります。

```markdown
> 役に立つこと
{: .prompt-tip }
```

> 役に立つこと
{: .prompt-tip }

> 知っておくこと
{: .prompt-info }

> 注意すること
{: .prompt-warning }

> してはいけないこと
{: .prompt-danger }

## リンク

{% raw %}
```markdown
[自分のブログのほかの記事]({{site.url}}/posts/getting-started/)
[新しいウィンドウで開くリンク](https://github.com){: target="_blank" }
```
{% endraw %}

[自分のブログのほかの記事]({{site.url}}/posts/getting-started/)は、見ているウィンドウで開きます。アドレスの後ろに `{: target="_blank" }` を付けると、[新しいウィンドウで開くリンク](https://github.com){: target="_blank" }になり、横にアイコンが付きます。

## ほかの言語に翻訳する

記事の横に翻訳ファイルを置くと、訪問者が言語を変えたときにその記事も変わります。名前は `2026-12-22-writing-posts.ja.md` のように、最後に言語(`en`、`ja`)を付けます。翻訳がない記事は元のまま表示します。

```yaml
---
title: "記事の書き方"
description: "ファイル名と先頭の設定、よく使う構文"
---
```

カテゴリー、タグ、日付は元の記事と同じです。カバー画像も、書かなければ元の記事のものを使います。日本語の記事のアドレスは `/ja/posts/writing-posts/` です。記事の管理で元の記事を削除したりアドレスを変えたりすると、翻訳も一緒に変わります。翻訳を書いたり直したりするのはファイルで行います。

カテゴリーとタグの名前は、[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } の `names` に一度書くだけで、すべての記事で変わります。

## 固定する、隠す

先頭の設定に 1 行加えます。

| 書くもの | できること |
| :-- | :-- |
| `pin: true` | ホームの一番上に固定 |
| `done: false` | 記事は開くが、ホームの一覧には出ない |
| `published: false` | ブログに含めない |

リポジトリが公開なら、`published: false` で隠した記事も GitHub では見えます。
