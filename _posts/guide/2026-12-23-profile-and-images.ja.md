---
title: "プロフィール画面と写真を変える"
description: "名前とリンク、紹介文、共有画像とファビコンを自分のものに"
---

[記事の管理を接続]({{site.url}}/posts/connecting-admin/)していれば、**プロフィール**と**ブログの設定**メニューで画面を見ながら直します。接続していなければ、次のファイルを開きます。ファイルは GitHub で鉛筆ボタンを押して直し、**Commit changes** を押すと保存されます。

## 名前とリンク

[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } の `profile` と `images` を直します。プロフィール画面、記事を書いた人の名前、検索結果、ターミナルで使われます。

```json
"profile": {
  "name": "自分の名前",
  "job": "フロントエンド開発者",
  "tagline": "一言紹介",
  "email": "me@example.com",
  "contactTitle": "連絡先",
  "links": [{ "name": "", "url": "https://github.com/自分のID" }]
},
"images": {
  "profile": "/assets/img/profile.png",
```
{: file="blog.config.json" }

- `links` は書いた順にボタンになります。名前を空にすると、GitHub や LinkedIn のようにサイト名とアイコンが自動で表示されます。
- 記事の管理の**プロフィール**で写真を選ぶと、**プロフィール写真の位置合わせ**が開きます。写真をドラッグして動かし、スライダーで大きさを合わせます。動くGIFはそのまま使います。
- `images.profile` を空にすると、最初の画面とプロフィール画面、共有画像から写真の場所がなくなり、プロフィールメニューには人のアイコンが表示されます。記事の管理では**写真を外す**を押します。
- `email` を空にすると、メールのボタンは表示されません。書くと誰でも見られます。

## 紹介文

[about.md]({{site.repo}}/blob/main/about.md){: target="_blank" } にマークダウンで書きます。記事で使う構文はすべて使えます。さらに 2 つの機能があります。

**執筆の記録**は、いつ記事を書いたかを表すカレンダーです。好きな場所に次の 1 行を入れます。必要なければ削除します。

{% raw %}
```text
{% include post-calendar.html %}
```
{% endraw %}

**技術アイコン**は [skillicons.dev](https://skillicons.dev){: target="_blank" } の画像です。アドレスの `i=` の後ろに、名前をコンマで区切って書きます。

```markdown
![TypeScript, React](https://skillicons.dev/icons?i=typescript,react)
```

記事の管理では、アイコンを一覧から選びます。

## 共有画像とファビコン

**共有画像**は、メッセンジャーでブログのアドレスを送るときに表示される画像です。最初は、ブログのタイトルと名前、職業、一言紹介、プロフィール写真から自動で作られます。それらを直すと画像も変わります。**ファビコン**は、ブラウザーのタブ、検索結果、スマートフォンのホーム画面に表示される小さなアイコンです。

記事の管理の**ブログの設定**で、自分の画像に変えられます。共有画像は中央を 1200×630 に切り抜き、ファビコンは正方形の画像 1 枚から必要なサイズをすべて作ります。メッセンジャーや検索結果での見え方も、すぐ下に表示されます。

記事の管理を接続していない場合は、画像を `assets/img/blog/` フォルダーに入れて、[blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } にアドレスを書きます。空(`""`)にすると、最初のものを使います。

```json
"images": {
  "icon": "/assets/img/blog/icon-1.png",
  "share": "/assets/img/blog/share-1.jpg"
},
```
{: file="blog.config.json" }

## プロフィール写真

自分の画像のファイル名を次と同じにして、[assets/img フォルダーへのアップロード]({{site.repo}}/upload/main/assets/img){: target="_blank" }を開きます。画像をドラッグ&ドロップして **Commit changes** を押すと、元の画像と入れ替わります。サイズも合わせるのがおすすめです。

| ファイル | サイズ | 使われる場所 |
| :-- | :-- | :-- |
| `profile.png` | 400×400 | 最初の画面、プロフィールメニュー、プロフィール画面、共有画像。最初の画面とメニューでは円の形なので、四隅が切れます |

変えたのに古い画像が見えるときは、ブラウザーやメッセンジャーが前のものを覚えています。時間がたつと変わります。
