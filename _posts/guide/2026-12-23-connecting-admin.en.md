---
title: "Connect the post manager"
description: "Set up a GitHub App and a sign-in server to write and upload posts in your browser"
---

Connect the post manager (`/admin/`) to write and upload posts from a browser or a phone. The blog works without it: just write posts as files in the `_posts` folder.

You need a GitHub account and a free [Cloudflare](https://dash.cloudflare.com) account. [Publish the blog first]({{site.url}}/posts/getting-started/), then start here.

> To try it before connecting, run `npm run dev` on your computer and open `http://localhost:4871/admin/`.
{: .prompt-tip }

## 1. Create a GitHub App

This allows the post manager to upload posts to your blog repository, and nowhere else.

Open [the page for creating a GitHub App](https://github.com/settings/apps/new) and fill it in as below. Leave everything else as it is.

| Field | Value |
| :-- | :-- |
| GitHub App name | Any name that nobody else is using |
| Homepage URL | Your blog's address |
| Callback URL | Leave it empty. You will fill it in at step 2 |
| Webhook → Active | Turn it off |
| Repository permissions → Contents | **Read and write** (uploads posts) |
| Repository permissions → Actions | **Read-only** (checks whether the blog has been built) |
| Where can this GitHub App be installed? | **Only on this account** |

Press **Create GitHub App** to open the app's settings page.

1. Write down the **Client ID**. It is not the same as the App ID above it.
2. Open **Install App** in the left menu and press **Install** next to your account.
3. Choose **Only select repositories** and select only your blog repository.

You will need the app's settings page again in step 2. To open it, press **Edit** in [your list of GitHub Apps](https://github.com/settings/apps).

## 2. Set up the sign-in server

The GitHub App's secret cannot be kept in the blog. A small server on Cloudflare keeps it for you and does nothing but check sign-ins.

### Create the server

1. In Cloudflare, open **Workers & Pages**, press **Create application** and start with **Hello World**.
2. Choose a name and press **Deploy**. You get an address like `https://name.your-account.workers.dev`. Write it down.
3. Press **Edit code** and delete all the code that is there.
4. Copy everything in `login-worker/worker.js` from your repository, paste it in and press **Deploy**.

### Link the app and the server

1\. In the GitHub App's settings page, enter the server address followed by `/callback` as the **Callback URL** and save.

```text
https://name.your-account.workers.dev/callback
```

2\. On the same page, under **Client secrets**, press **Generate a new client secret**. The secret is shown only once. Keep the page open and go on.

3\. In Cloudflare, open **Settings → Variables and Secrets** for the server, add these four values and press **Deploy**. Only the last one is a **Secret**. The others are **Text**.

| Name | Value |
| :-- | :-- |
| `BLOG` | Your blog's address, without a `/` at the end |
| `CLIENT_ID` | The Client ID from step 1 |
| `OWNER_ID` | Your GitHub user number |
| `GITHUB_CLIENT_SECRET` | The secret you just made |

To find your GitHub user number, open `https://api.github.com/users/your-id` and look for the number next to `id`. Only the account with this number can enter the post manager.

> Never write the secret in repository files, issues or chats. If you do so by mistake, delete it in the GitHub App's settings page and make a new one.
{: .prompt-danger }

4\. Open the server address in your browser. If you see this, it is ready. If `ready` is `false`, one of the four values is missing.

```json
{ "ok": true, "ready": true }
```

## 3. Fill in the settings file

Edit three lines in `src/config/admin.ts`. All of these values are safe to make public.

```ts
loginServer: "https://name.your-account.workers.dev",
clientId: "the Client ID you wrote down",
repo: "your-id/your-id.github.io",
```
{: file="src/config/admin.ts" }

Do not put a `/` at the end of `loginServer` either. Commit to `main` and wait for the blog to be deployed. Then open your blog's address with `/admin/` at the end. Press **Sign in with GitHub**. If you see your list of posts, you are done.

## If something goes wrong

| What you see | What to check |
| :-- | :-- |
| A `redirect_uri` error on GitHub | Whether the GitHub App's Callback URL is the server address + `/callback` |
| You sign in and return to the sign-in screen | `CLIENT_ID` and `GITHUB_CLIENT_SECRET` |
| This account cannot get in | Whether `OWNER_ID` is the number of the account you signed in with |
| **Check that you own the blog** fails | Whether `BLOG` is the address of the blog you have open, and whether the server's `ready` is `true` |
| **Load the post list** fails | `repo` in `admin.ts`, and whether the app is installed on that repository |
| GitHub refused to save | The app's Contents permission, and whether direct commits to `main` are blocked |

If you change the app's permissions later, GitHub asks you to approve them again. They take effect only after you approve them in **Install App → the gear icon**.

## When things change later

- **You changed the blog's address**: Change `BLOG` in Cloudflare to the new address too.
- **You update to a new version**: The app needs the **Workflows** permission as well, but only for versions that change the deployment files. The post manager tells you when it does.
- **You want to stop using it**: Empty `loginServer` and `clientId` in `admin.ts`, then delete the GitHub App and the Cloudflare server. The blog and your posts stay as they are.
