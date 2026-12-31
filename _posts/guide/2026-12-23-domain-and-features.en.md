---
title: "Add a domain, comments and ads"
description: "Connect your domain and turn on comments, view counts, ads and search engines as you need them"
---

Do only what you need. The blog works fine without any of this.

## Connect your domain

Do this only if you bought a domain. Otherwise, just use the free address GitHub gives you.

### 1. On the domain side

Open the **DNS settings** where you bought the domain. If Cloudflare manages it, choose the domain and go to **DNS → Records**. Add only the one that matches the address you want.

**For an address with something in front, such as `blog.example.com`**, add one record. The value is `your-id.github.io` whatever your repository is called.

| Type | Name | Value |
| :-- | :-- | :-- |
| CNAME | `blog` | `your-id.github.io` |

**For an address with nothing in front, such as `example.com`**, add four records.

| Type | Name | Value |
| :-- | :-- | :-- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

In Cloudflare, set **Proxy status** to **DNS only** (the gray cloud).

### 2. On the GitHub side

1. In your repository, go to **Settings → Pages → Custom domain**, enter the address you want and press **Save**. Do not put `https://` in front.
2. Press **Actions → Build and Deploy → Run workflow** to deploy again. The blog picks up the new address.
3. Turn on **Enforce HTTPS** in **Settings → Pages**. If you cannot press it yet, the certificate is still being made, so come back later. The blog opens without it, but with it on, the blog always opens at the secure address (`https`).

The check usually takes a few minutes, and up to a day. You may see warnings until then.

If you already connected the post manager, change `BLOG` in the Cloudflare sign-in server to the new address too.

> The four values can change, so check the [GitHub guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site){: target="_blank" } as well.
{: .prompt-info }

## Turn on optional features

Turn them on and off in **Blog settings** in the post manager. Your changes reach the blog only after you press **Apply** in **Changes**.

### Comments

Comments use [giscus](https://giscus.app){: target="_blank" }. They are stored in your repository's GitHub Discussions, and visitors write with their GitHub accounts.

1. In your public repository, go to **Settings → General → Features** and turn on **Discussions**.
2. Install the [giscus app](https://github.com/apps/giscus){: target="_blank" } on that repository.
3. On [giscus.app](https://giscus.app){: target="_blank" }, enter the repository and choose a category. Code appears near the bottom. Copy all of it.
4. In **Blog settings**, turn on **Comments** and paste the code. The blog picks out the values it needs.

The blog decides how posts are matched, and the language and colors. Colors can look different on your computer. They match once the blog is deployed.

### View counts

When this is on, every post shows its view count. [myhits](https://myhits.vercel.app){: target="_blank" } does the counting. If the address of the blog or a post changes, its count starts again from zero. If you changed the address of your blog, add `"viewCounterUrl": "https://old-address",` under `viewCounter` in `blog.config.json` to keep the numbers you had.

### Ads

After Google AdSense approves you, enter the number that starts with `ca-pub-` in **Google AdSense ID**. `ads.txt` is made for you. At an address with a name after it, such as `your-id.github.io/blog`, AdSense cannot find this file. **Auto ads** in AdSense decides where ads appear. Ads never appear in the post manager, or in a browser signed in to it. To check your ads, open the blog in a private window.

Turn on **Ad blocker notice** under the ID, and visitors who block ads are asked once, in the corner, to allow them on this blog. It never covers the post, and after it is closed it stays away for a week. It never appears in a browser signed in to the post manager. It can also appear when ads are blocked for another reason, such as a company network.

### Turn them on with a file

If you did not connect the post manager, edit [blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } directly and commit. This is how it looks with everything on. Leave anything you do not use at its default (`null`, `false`, `""`).

```json
"features": {
  "comments": {
    "repo": "your-id/your-id.github.io",
    "repoId": "R_...",
    "category": "Announcements",
    "categoryId": "DIC_..."
  },
  "viewCounter": true,
  "adsenseClient": "ca-pub-0000000000000000",
  "adBlockNotice": true,
  "googleVerification": "verification value",
  "naverVerification": "verification value"
},
```
{: file="blog.config.json" }

The four values for comments are `data-repo`, `data-repo-id`, `data-category` and `data-category-id` in the giscus code.

## Appear in search

The sitemap (`/sitemap.xml`) and RSS (`/rss.xml`) are made for you. All you have to do is tell search engines about your blog.

- **Google**: Register the address in [Search Console](https://search.google.com/search-console){: target="_blank" }. Paste the **HTML tag** line as it is into **Google search verification** in **Blog settings** and apply it. Once verified, submit the sitemap address.
- **Naver**, a Korean search engine: Register the address in [Search Advisor](https://searchadvisor.naver.com){: target="_blank" }. Paste the **HTML tag** line as it is into **Naver search verification** in **Blog settings** and apply it. Once verified, submit the sitemap and RSS addresses.

It takes from a few days to a few weeks to appear in search. To see how often a post is shown and clicked, open **Search stats** in **Post info** in the post manager.
