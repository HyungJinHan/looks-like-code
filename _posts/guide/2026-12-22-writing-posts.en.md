---
title: "Writing posts"
description: "File names, front matter and common syntax"
---

This is how to write posts as files. To write in your browser, see [Write in the post manager]({{site.url}}/posts/writing-in-admin/). For photos, see [Add photos and videos]({{site.url}}/posts/photos-and-videos/).

## Create a file

Create `YYYY-MM-DD-address.md` in `_posts`. You can use any folders you like. This post is `2026-12-22-writing-posts.md`, and its address is `/posts/writing-posts/`.

Start the file with front matter. `title`, `description`, `categories` and `tags` are required.

```yaml
---
title: "Post title"
description: "Shown in lists and search results"
date: 2026-01-01 10:00:00 +0900
categories: [Main category, Subcategory]
tags: [tag1, tag2]
image:
  path: /assets/img/cover.png
---
```

## Callouts

> Something helpful
{: .prompt-tip }

> Something to know
{: .prompt-info }

> Something to watch out for
{: .prompt-warning }

> Something not to do
{: .prompt-danger }

## Link to another post

Write the address of the post, like [Make it your blog]({{site.url}}/posts/getting-started/).

## Translate a post

Put a translation file next to a post, and the post changes when a visitor switches languages. Add the language (`en`, `ja`) to the end of the name, as in `2026-12-22-writing-posts.en.md`. Posts without a translation appear as written.

```yaml
---
title: "Writing posts"
description: "File names, front matter and common syntax"
---
```

Categories, tags and the date come from the original. So does the cover image unless you set one. The address of the English post is `/en/posts/writing-posts/`. When you delete the original or change its address in the post manager, its translations follow. Translations themselves are written and edited as files.

To translate category and tag names, add them once to `names` in `src/config/site.ts`. They change in every post.

## Lists and tables

- [x] Done
- [ ] To do

| Item | Meaning |
| :-- | :-- |
| `pin: true` | Pin to the top of the home page |
| `done: false` | The post opens but is left out of the home list |
| `published: false` | Not included in the blog |

If your repository is public, a post hidden with `published: false` can still be seen on GitHub.
