---
title: "Add photos and videos"
description: "Photo size and position, cover images and YouTube videos"
---

## In the post manager

Press the **Images** button above the editor, or **drag and drop or paste** a photo into the text. On a phone, tap the photo button below the editor. Before adding it, choose its width, position, shadow and the caption below it.

- You can upload PNG, JPG, WebP and GIF files of up to 10 MB each.
- Photos wider than 1600px are made smaller, and details such as where they were taken are removed. GIFs are uploaded as they are.
- Photos are uploaded together with the post.
- Use **Pick from uploaded** to reuse a photo that is already in your repository.

## As files

Open [Upload to the assets/img folder]({{site.repo}}/upload/main/assets/img){: target="_blank" }, drag and drop the photo and press **Commit changes**. Then write its address in the post. If you have many photos, it helps to make a folder for each post, such as `assets/img/posts/post-address/`.

```markdown
![What the photo shows](/assets/img/share.png)
_Caption below the photo_
```

![The looks-like-code share image](/assets/img/share.png)
_Caption below the photo_

The description in square brackets is read by search engines and by people who cannot see the photo. Even a short one helps.

Photos added as files are not made smaller, and their details are not removed. Photos taken on a phone can contain your location, so check before you upload.

### Size and position

Write these right after the photo.

```markdown
![Description](/assets/img/profile.png){: width="30%"}
```

![The default profile picture](/assets/img/profile.png){: width="30%"}

| What to write | Result |
| :-- | :-- |
| `{: width="70%"}` | Sets the width |
| `{: .align-left width="40%"}` | On the left, with text below it |
| `{: .align-right width="40%"}` | On the right, with text below it |
| `{: .left width="40%"}` | On the left, with text beside it |
| `{: .right width="40%"}` | On the right, with text beside it |
| `{: .shadow}` | Shadow |

### Different photos for light and dark

```markdown
![Description](/assets/img/light.png){: .light}
![Description](/assets/img/dark.png){: .dark}
```

## Cover image

It appears at the top of the post and when you send its address in a messenger. In the post manager, choose it in **Post info → Cover image**. In a file, write it in the front matter.

```yaml
image:
  path: /assets/img/posts/post-address/cover.png
  alt: What the photo shows
```

Without one, messengers show [the blog's share image]({{site.url}}/posts/profile-and-images/).

## YouTube videos

In the post manager, paste the video's address into the **YouTube** tab of the photo window. In a file, write the characters after `v=` in the video's address.

{% raw %}
```text
{% include embed/youtube.html id='VIDEO-ID' %}
```
{% endraw %}

Do not upload video files to your repository. Upload them to YouTube, then add them.
