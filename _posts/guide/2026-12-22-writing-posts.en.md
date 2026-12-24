---
title: "Writing posts"
description: "File names, front matter and common syntax"
---

This is how to write posts as files. To write in your browser, see [Write in the post manager]({{site.url}}/posts/writing-in-admin/). For photos, see [Add photos and videos]({{site.url}}/posts/photos-and-videos/).

## At a glance

One post is one file. Upload the file below and you get a post like this. The same numbers go together.

```markdown
---
title: "First post"
categories: [Journal, Dev]
description: "Starting a blog"
date: 2026-01-01 10:00:00 +0900
image:
  path: /assets/img/share.png
tags: [start, blog]
---

Today I made a **blog**.

## What I will write

- What I learn
- What I make
```
{: .post-example file="2026-01-01-first-post.md" }

The part between the `---` lines is the **front matter**, which holds information about the post. Everything below it is the **body**. The title and description also appear in post lists and search results. Categories become folders in the post explorer, and headings become the outline.

## Create and upload a file

1. Open [Create a new file in _posts]({{site.repo}}/new/main/_posts){: target="_blank" }.
2. In the name field, enter **date-address.md**, such as `2026-01-01-first-post.md`. Keep the address short and in English.
3. Copy the file above, paste it in and change it to your own post.
4. Press **Commit changes**. The post appears on the blog a few minutes later.

> You do not have to do this on the GitHub website. You can create and edit files in an IDE such as VS Code or any text editor, then commit and push. The result is the same.
{: .prompt-info }

`title`, `description`, `categories` and `tags` are required. If you have no cover image, delete the two lines `image` and `path`. You can sort files into folders inside `_posts`.

## Callouts

Write the text after `>`, and the type on the very next line. The types are `tip`, `info`, `warning` and `danger`.

```markdown
> Something helpful
{: .prompt-tip }
```

> Something helpful
{: .prompt-tip }

> Something to know
{: .prompt-info }

> Something to watch out for
{: .prompt-warning }

> Something not to do
{: .prompt-danger }

## Links

{% raw %}
```markdown
[Another post on my blog]({{site.url}}/posts/getting-started/)
[A link that opens in a new window](https://github.com){: target="_blank" }
```
{% endraw %}

[Another post on my blog]({{site.url}}/posts/getting-started/) opens in the same window. Add `{: target="_blank" }` after the address and you get [a link that opens in a new window](https://github.com){: target="_blank" }, with an icon next to it.

## Translate a post

Put a translation file next to a post, and the post changes when a visitor switches languages. Add the language (`en`, `ja`) to the end of the name, as in `2026-12-22-writing-posts.en.md`. Posts without a translation appear as written.

```yaml
---
title: "Writing posts"
description: "File names, front matter and common syntax"
---
```

Categories, tags and the date come from the original. So does the cover image unless you set one. The address of the English post is `/en/posts/writing-posts/`. When you delete the original or change its address in the post manager, its translations follow. Translations themselves are written and edited as files.

To translate category and tag names, add them once to `names` in [blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" }. They change in every post.

## Pin or hide a post

Add one line to the front matter.

| What to write | What it does |
| :-- | :-- |
| `pin: true` | Pin to the top of the home page |
| `done: false` | The post opens but is left out of the home list |
| `published: false` | Not included in the blog |

The author is the name on your About page. To use another name for one post, add `author: Name`.

If your repository is public, a post hidden with `published: false` can still be seen on GitHub.
