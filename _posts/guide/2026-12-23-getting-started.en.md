---
title: "Make it your blog"
description: "Create a repository, put it on the internet, and change the title"
---

Steps 1 to 3 are all you need to open your blog. You do not need your own domain. Read the rest when you need it.

This is a sample post. When you have finished reading, press **Delete all sample posts** in the post manager, or delete every file in the `_posts` folder, and start writing your own.

## 1. Create a repository

In [the template repository](https://github.com/HyungJinHan/looks-like-code){: target="_blank" }, press **Use this template → Create a new repository**. Choose **Public**, and pick a name that matches the address you want.

| Address you want | Repository name |
| :-- | :-- |
| The free address `https://your-id.github.io` | `your-id.github.io` |
| Your own domain `https://blog.example.com` | Anything you like |

> Without your own domain, a name such as `blog` stops the blog from being built.
{: .prompt-warning }

## 2. Put it on the internet

1. In your repository, go to **Settings → Pages** and change **Source** to **GitHub Actions**. If you use your own domain, [connect it here]({{site.url}}/posts/domain-and-features/) and come back.
2. Open **Actions** at the top of the repository, choose **Build and Deploy** on the left and press **Run workflow**.
3. When it turns green after a few minutes, open your blog's address.

You may see one failed run from right after you created the repository. It ran before you did step 1, so you can ignore it.

## 3. Change the title and description

Open [blog.json]({{site.repo}}/blob/main/src/config/blog.json){: target="_blank" } and press the pencil button at the top right. Change the title and description and press **Commit changes** to save. The blog changes a few minutes later. You can edit any other file the same way.

```json
"title": "My blog",
"description": "Shown in search results",
```
{: file="src/config/blog.json" }

Change other things here.

| What to change | File |
| :-- | :-- |
| Name, job title, links, email | [profile.json]({{site.repo}}/blob/main/src/config/profile.json){: target="_blank" } |
| Text on the About page | [about.md]({{site.repo}}/blob/main/src/config/about.md){: target="_blank" } |
| Logo, profile photo | [assets/img]({{site.repo}}/tree/main/assets/img){: target="_blank" } |
| Share image, favicon | **Blog settings** in the post manager |

See [Change the About page and photos]({{site.url}}/posts/profile-and-images/) for details.

## 4. Connect the post manager

To write and upload posts in your browser, [connect the post manager]({{site.url}}/posts/connecting-admin/). Without it, [write posts as files]({{site.url}}/posts/writing-posts/) in the `_posts` folder.

## Choose a color theme

Use the gear at the bottom left to choose from four color themes, light or dark. On a phone, it is the **Settings** button at the bottom. Your choice is saved only in that browser.

> The theme we recommend most is **One Dark**. We looked for objective reasons and found none beyond the developer's own taste. Choose **One** and **Dark**.
{: .prompt-tip }

## Choose languages

Menus and buttons are available in Korean, English and Japanese. Posts change only if they have a translation file next to them. The blog opens in the language you list first.

```json
"languages": ["en", "ko", "ja"],
```
{: file="src/config/blog.json" }

If you keep only one, the language menu disappears.

Category and tag names change only if you list them under `names` in [site.ts]({{site.repo}}/blob/main/src/config/site.ts){: target="_blank" }.

```ts
글쓰기: { en: "Writing", ja: "書き方" },
```
{: file="src/config/site.ts" }

## Optional features

Comments, view counts and ads are off. Turn them on in **Blog settings** in the post manager or in [blog.json]({{site.repo}}/blob/main/src/config/blog.json){: target="_blank" }. Features that are off never call outside sites. [Add a domain, comments and ads]({{site.url}}/posts/domain-and-features/) explains how to turn them on and connect your own domain.
