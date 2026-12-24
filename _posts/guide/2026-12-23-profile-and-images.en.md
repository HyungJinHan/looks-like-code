---
title: "Change the About page and logo"
description: "Make the name, links, introduction, share image and favicon your own"
---

If you [connected the post manager]({{site.url}}/posts/connecting-admin/), edit everything in **About** and **Blog settings** while seeing the result. If not, open the files below. On GitHub, press the pencil button to edit a file and **Commit changes** to save it.

## Name and links

Edit [profile.json]({{site.repo}}/blob/main/src/config/profile.json){: target="_blank" }. It is used on the About page, for the author name, in search results and in the terminal.

```json
{
  "avatar": "/assets/img/profile.png",
  "name": "My name",
  "job": "Front-end developer",
  "tagline": "One-line introduction",
  "links": [{ "name": "", "url": "https://github.com/your-id" }],
  "email": "me@example.com",
  "contactTitle": "Contact"
}
```
{: file="src/config/profile.json" }

- `links` become buttons in the order you write them. Leave the name empty and the site name and icon, such as GitHub or LinkedIn, are filled in for you.
- When you choose a photo under **About** in the post manager, the **Position your profile photo** window opens. Drag the photo to move it, and use the slider to change its size. Animated GIFs are used as they are.
- Leave `avatar` empty to show the About page and share image without a photo. The profile menu shows a person icon instead. In the post manager, press **Remove photo**.
- Leave `email` empty to hide the email button. If you fill it in, anyone can see it.

## Introduction

Write it in Markdown in [about.md]({{site.repo}}/blob/main/src/config/about.md){: target="_blank" }. Everything that works in posts works here, plus two more things.

**Writing activity** is a calendar of when you wrote posts. Put this line where you want it, or delete it if you do not need it.

{% raw %}
```text
{% include post-calendar.html %}
```
{% endraw %}

**Tech icons** come from [skillicons.dev](https://skillicons.dev){: target="_blank" }. List the names after `i=` in the address, separated by commas.

```markdown
![TypeScript, React](https://skillicons.dev/icons?i=typescript,react)
```

In the post manager, you pick icons from a list.

## Share image and favicon

The **share image** appears when you send your blog's address in a messenger. At first it is made for you from the blog title and your name, job title, one-line introduction and profile photo. Change any of them and the image changes too. The **favicon** is the small icon in browser tabs, search results and phone home screens.

You can use your own images from **Blog settings** in the post manager. The center of the share image is cropped to 1200×630, and every favicon size is made from one square image. A preview just below shows how they look in messengers and search results.

If you did not connect the post manager, put the images in the `assets/img/blog/` folder and write their addresses in [blog.json]({{site.repo}}/blob/main/src/config/blog.json){: target="_blank" }. Leave a value empty (`""`) to use the default.

```json
"shareImage": "/assets/img/blog/share-1.jpg",
"icon": "/assets/img/blog/icon-1.png",
```
{: file="src/config/blog.json" }

## Logo and profile photo

Give your images exactly the names below and open [Upload to the assets/img folder]({{site.repo}}/upload/main/assets/img){: target="_blank" }. Drag and drop them and press **Commit changes** to replace the originals. It is best to match the sizes too.

| File | Size | Where it is used |
| :-- | :-- | :-- |
| `logo.png` | 500×500 | Logo on the home page |
| `profile.png` | 400×400 | Profile photo. The profile menu shows it in a circle, so the corners are cut off |

If you still see the old image, your browser or messenger is remembering it. It changes after a while.
