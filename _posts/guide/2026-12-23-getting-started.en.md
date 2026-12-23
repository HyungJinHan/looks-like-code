---
title: "Make it your blog"
description: "Create a repository, change the title and address, and publish to GitHub Pages"
---

This is a sample post. When you have finished reading, press **Delete all sample posts** in the post manager, or delete every file in the `_posts` folder, and start writing your own.

## Create a repository

On GitHub, press **Use this template** to create a new repository. If you do not have your own domain, name the repository `your-id.github.io`.

> The blog breaks at addresses with a folder at the end, such as `your-id.github.io/blog`.
{: .prompt-warning }

## Change the title and address

Change the address in `src/config/site.ts`.

```ts
url: "https://your-id.github.io",
```
{: file="src/config/site.ts" }

The title and description are in `src/config/blog.json`. They are used on the blog, in search results, in RSS and in the terminal. Once the post manager is connected, you can change them in **Blog settings** too.

```json
"title": "My blog",
"description": "Shown in search results",
```
{: file="src/config/blog.json" }

| What to change | File |
| :-- | :-- |
| Name, job title, links, email | `src/config/profile.json` |
| Text on the About page | `src/config/about.md` |
| Logo, profile photo | `assets/img/` |
| Share image, favicon | **Blog settings** in the post manager |

See [Change the About page and logo]({{site.url}}/posts/profile-and-images/) for details.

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

Category and tag names change only if you list them under `names` in `src/config/site.ts`.

```ts
글쓰기: { en: "Writing", ja: "書き方" },
```
{: file="src/config/site.ts" }

## Publish

In your repository, go to **Settings → Pages → Source** and choose **GitHub Actions**. Then commit to `main`. The blog is checked, built and updated.

## Connect the post manager

To write and upload posts in your browser, [connect the post manager]({{site.url}}/posts/connecting-admin/). Without it, [write posts as files]({{site.url}}/posts/writing-posts/) in the `_posts` folder.

## Optional features

Comments, view counts and ads are off. Turn them on in **Blog settings** in the post manager or in `src/config/blog.json`. Features that are off never call outside sites. [Add a domain, comments and ads]({{site.url}}/posts/domain-and-features/) explains how to turn them on and connect your own domain.
