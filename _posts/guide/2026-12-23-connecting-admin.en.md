---
title: "Connect the post manager"
description: "Set up a sign-in server and a GitHub App to write and upload posts in your browser"
---

Connect the post manager (`/admin/`) to write and upload posts from a browser or a phone. The blog works fine without it. See [Start with this post]({{site.url}}/posts/what-you-can-do/) for what it makes easier.

## Before you start

You need two things.

- **A GitHub account and a [Cloudflare](https://dash.cloudflare.com){: target="_blank" } account**. Both are free.
- **A blog that opens on the internet**. If you do not have one yet, start with [Make it your blog]({{site.url}}/posts/getting-started/).

> If you plan to use your own domain, [connect the domain first]({{site.url}}/posts/domain-and-features/). You enter the blog's address twice below, and you would have to enter it again if it changed later.
{: .prompt-info }

You will copy a few values along the way. Paste them into the dashed boxes, and they are collected in **Notes** at the bottom of the screen, ready to copy again when you need them. First, check that this is your blog's address.

<div data-memo="blog"></div>

## 1. Create the sign-in server

This is a small server on Cloudflare that checks sign-ins.

1. In [Cloudflare](https://dash.cloudflare.com){: target="_blank" }, open **Workers & Pages**, press **Create application** and start with **Hello World**.
2. Give it a name such as `blog-login` and press **Deploy**.
3. You get an address like `https://blog-login.your-account.workers.dev`. Copy it and paste it into the box below.
   <div data-memo="server" data-step="1" data-example="https://blog-login.your-account.workers.dev"></div>
4. Press **Edit code** and delete all the code that is there.
5. Open [worker.js]({{site.repo}}/blob/main/login-worker/worker.js){: target="_blank" } and press the copy button at the top right of the code.
6. Go back to Cloudflare, paste it in and press **Deploy**.

## 2. Create a GitHub App

The app allows the post manager to upload posts to your blog repository. Open [the page for creating a GitHub App](https://github.com/settings/apps/new){: target="_blank" } and fill in only the fields below. Leave everything else as it is.

| Field | Value |
| :-- | :-- |
| GitHub App name | Any name that nobody else is using |
| Homepage URL | The blog address in Notes |
| Redirect URI | The address in the box below |
| Webhook → Active | Turn it off |
| Repository permissions → Contents | **Read and write** |
| Repository permissions → Actions | **Read-only** |
| Where can this GitHub App be installed? | **Only on this account** |

Copy this into Redirect URI. It is the sign-in server address followed by `/callback`. If you do not see the field, press **Add redirect URI**.

```text
https://blog-login.your-account.workers.dev/callback
```

Press **Create GitHub App** to open the app's settings page. Do two things from its left menu.

1. **Install App**: Press **Install** next to your account, choose **Only select repositories** and select only your blog repository.
2. **Credentials**: Copy the **Client ID** and paste it into the box below. It starts with `Iv`. It is not the App ID, which is only numbers.
   <div data-memo="clientId" data-step="2" data-example="the Client ID from step 2"></div>

Keep this page open. If you closed it, press **Edit** in [your GitHub Apps](https://github.com/settings/apps){: target="_blank" }.

## 3. Add the values to the server

In Cloudflare, open the server from step 1 and add four values in **Settings → Variables and Secrets**.

| Name | Type | Value |
| :-- | :-- | :-- |
| `BLOG` | Text | The blog address in Notes, without a `/` at the end |
| `CLIENT_ID` | Text | The Client ID in Notes |
| `OWNER_ID` | Text | Your GitHub number |
| `GITHUB_CLIENT_SECRET` | **Secret** | The client secret |

**Your GitHub number** is a number GitHub gives to every account. It is not shown on GitHub, but you can see it next to `"id"` when you open the address below. If the address says `your-id`, replace that with your GitHub username. Check that `"login"` is your username too.

```text
https://api.github.com/users/your-id
```

<div data-memo="number" data-step="3" data-account="your-id"></div>

Only the account with this number can enter the post manager.

To get **the client secret**, go to **Credentials → Client secret** in the GitHub App and press **Generate a new client secret**. It is shown only once, so copy it right away and paste it into Cloudflare.

When all four are in, press **Deploy** and open the sign-in server address from Notes in your browser.

| What you see | What it means |
| :-- | :-- |
| `"ready": true` | All set. Go on to step 4 |
| `"ready": false` | One of the four values is missing or has the wrong name |
| `Hello World` | The code from step 1 was not pasted in |

> Never write the client secret in repository files, issues or chats. If you do so by mistake, delete it in **Credentials** and make a new one.
{: .prompt-danger }

## 4. Add the values to your blog

Open [blog.config.json]({{site.repo}}/blob/main/blog.config.json){: target="_blank" } and press the pencil button at the top right. Find `admin` and enter the sign-in server address and the Client ID between the quotation marks. Both values are safe to make public.

```json
"admin": {
  "loginServer": "https://blog-login.your-account.workers.dev",
  "clientId": "the Client ID from step 2"
},
```
{: file="blog.config.json" }

Press **Commit changes** to save, and the blog is built again. It is done when [the progress page]({{site.repo}}/actions){: target="_blank" } turns green.

Open your blog's address with `/admin/` at the end and press **Sign in with GitHub**. If you see your list of posts, it worked.

> To try it before connecting, open the [post manager demo on the guide site](https://template.hyungjinhan.com/admin/){: target="_blank" }. To try it with your own posts, run `npm run dev` on your computer and open `http://localhost:4871/admin/`.
{: .prompt-tip }

## If something goes wrong

| What you see | What to check |
| :-- | :-- |
| A `redirect_uri` error on GitHub | Whether the GitHub App's Redirect URI is the server address + `/callback` |
| You sign in and return to the sign-in screen | `CLIENT_ID` and `GITHUB_CLIENT_SECRET` |
| This account cannot get in | Whether `OWNER_ID` is the number of the account you signed in with |
| **Check that you own the blog** fails | Whether `BLOG` is the address of the blog you have open, and whether the server's `ready` is `true` |
| **Load the post list** fails | Whether the GitHub App is installed on the blog repository |
| GitHub refused to save | The app's Contents permission, and whether direct commits to `main` are blocked |

If you change the app's permissions later, GitHub asks you to approve them again. They take effect only after you approve them in **Install App → the gear icon**.

## When things change later

- **You changed the blog's address**: Change `BLOG` in Cloudflare to the new address too.
- **You update to a new version**: The app needs the **Workflows** permission as well, but only for versions that change the deployment files. The post manager tells you when it does.
- **You want to stop using it**: Empty `loginServer` and `clientId` in `blog.config.json`, then delete the GitHub App and the Cloudflare server. The blog and your posts stay as they are.
