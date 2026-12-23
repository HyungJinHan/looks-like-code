---
title: "記事の書き方"
description: "ファイル名と先頭の設定、よく使う文法"
---

ファイルで記事を書く方法です。ブラウザーで書く方法は[記事の管理で記事を書く]({{site.url}}/posts/writing-in-admin/)に、写真は[写真と動画を入れる]({{site.url}}/posts/photos-and-videos/)にあります。

## ファイルを作る

`_posts` の中に `YYYY-MM-DD-アドレス.md` という名前で作ります。フォルダーは自由に分けられます。この記事のファイルは `2026-12-22-writing-posts.md` で、アドレスは `/posts/writing-posts/` です。

ファイルの先頭には記事の情報を書きます。`title`、`description`、`categories`、`tags` は必ず必要です。

```yaml
---
title: "記事のタイトル"
description: "一覧と検索結果に表示される説明"
date: 2026-01-01 10:00:00 +0900
categories: [大きいカテゴリー, 小さいカテゴリー]
tags: [タグ1, タグ2]
image:
  path: /assets/img/cover.png
---
```

## 案内ボックス

> 役に立つこと
{: .prompt-tip }

> 知っておくこと
{: .prompt-info }

> 注意すること
{: .prompt-warning }

> してはいけないこと
{: .prompt-danger }

## ほかの記事へのリンク

記事のアドレスをそのまま書きます。[自分のブログに変える]({{site.url}}/posts/getting-started/)のようになります。

## ほかの言語に翻訳する

記事の横に翻訳ファイルを置くと、訪問者が言語を変えたときにその記事も変わります。名前は `2026-12-22-writing-posts.ja.md` のように、最後に言語（`en`、`ja`）を付けます。翻訳がない記事は元のまま表示します。

```yaml
---
title: "記事の書き方"
description: "ファイル名と先頭の設定、よく使う文法"
---
```

カテゴリー、タグ、日付は元の記事と同じです。カバー画像も、書かなければ元の記事のものを使います。日本語の記事のアドレスは `/ja/posts/writing-posts/` です。記事の管理で元の記事を削除したりアドレスを変えたりすると、翻訳も一緒に変わります。翻訳を書いたり直したりするのはファイルで行います。

カテゴリーとタグの名前は、`src/config/site.ts` の `names` に一度書くだけで、すべての記事で変わります。

## リストと表

- [x] 終わったこと
- [ ] これからすること

| 項目 | 意味 |
| :-- | :-- |
| `pin: true` | ホームの一番上に固定 |
| `done: false` | 記事は開くが、ホームの一覧には出ない |
| `published: false` | ブログに含めない |

リポジトリが公開なら、`published: false` で隠した記事も GitHub では見えます。
