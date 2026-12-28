---
title: "Write in the post manager"
description: "Write, upload, edit and delete posts in your browser"
---

Open your blog's address with `/admin/` at the end. If you have not connected it yet, start with [Connect the post manager]({{site.url}}/posts/connecting-admin/). It works on computers and phones.

## Write a new post

1. Press **New post**.
2. In **Post info**, enter the title, description, address, category and tags. Pick categories and tags you already use, or type a new name. Keep the address short and in English. You cannot change it once the post is public.
3. Write the post. **Preview** shows how it will look on the blog. Press a spot in the preview to go to that line in the editor. On a phone, press it twice.

Press `/` in the text to insert headings, tables, callouts, photos and more. Keep typing, as in `/table`, to search. The **Syntax** tab has every form with an example.

Press `Enter` in a quote or a list and the next line starts with the same `>` or `-`. A numbered list gets the next number, and adding an item in the middle renumbers the rest. Press it again on an empty line to finish. `Shift` + `Enter` only breaks the line.

Select some text and paste a URL to turn it into a link. Select some text and press `` ` `` or `(` to wrap it instead of replacing it. Select text and press `*` for italics, press it again for bold, or press `~` for strikethrough.

Paste a table copied from Excel or a web page and it becomes a Markdown table, with the first row as the header. Press `Ctrl` + `Shift` + `V` to paste only the text.

Links have their own window for the name and address. **Choose from my posts** lets you link to a published post from a list. Turn on **Open in a new window** and the link opens a new window without closing the post being read, with an icon next to the link. It turns on by itself when you enter an address on another site. To edit a link you already added, put the cursor on it and open the window again.

Characters that are awkward to type work the same way. `/1` gives ①, `/->` gives →, and `/arrows` or `/special` lists several at once. You can also pick them under **Special characters** in the **Syntax** tab.

For a quiz, insert options with `/choices`. Readers pick one, and press it again to clear it.

To give readers a place to write, insert a box with `/memo` and name it. What they write is collected in the notes window and stays only in their own browser, separately for each post.

> Math and diagrams appear only after you turn on **Use math** or **Use diagrams** in **Post info**.
{: .prompt-info }

### Start from a post template

Save a layout you use often as a post template, and new posts open with it filled in. **New post** asks whether to start from a **Blank post** or a template.

- Select **New post template**, fill it in like a post, then select **Save** in **Changes**. It can hold a description, categories, and tags too.
- Use the pencil next to a template to edit it and the trash can to delete it. Posts you already wrote don't change.
- Templates are saved as `.md` files in the `_templates` folder of your repository. You can also put your own `.md` files there. They don't appear on the blog, but if the repository is public, they can be seen on GitHub.

## Drafts

Your writing is saved as you go, and you can leave and come back to it. But it is saved **only in the browser you are using**.

- You cannot continue on another device. To do that, save the post as private.
- If you clear the browser's site data, drafts are cleared too.

## Upload

When you have finished, press **Review & upload** above the text (**Upload** on a phone). **Changes** opens and shows the lines that differ from the blog. Check them and press **Upload**. The post is saved to GitHub and the blog is built again. It usually takes a few minutes and continues even if you move to another screen.

Even if you edited several things, only the one you are viewing is uploaded. To send several together, press **+** in the list to move them to **Ready to publish**. You can mix posts and settings. The button changes to **Publish 2 changes**, for example, and everything is saved and deployed once. Posts you did not select are not uploaded.

You can publish something else while an upload is still running. The earlier one goes live together with the later one, and both are listed in order under **Progress**. On a computer, drag the top edge of **Progress** to change its height. After closing it, press **Progress** at the very bottom of the screen to open it again. The record is cleared when you reopen the post manager.

The commit message is written for you from what you did, such as `docs: add Balancing trees`. You can change it before uploading.

If something is missing or a link is broken, you are told before you upload.

### Private posts

New posts start as private. Press **Save as private** to save a post to GitHub without showing it on the blog. To show it on the blog, press **Make public** and upload.

> If your repository is public, anyone can see private posts on GitHub. Do not write anything that must stay secret.
{: .prompt-warning }

## Edit and delete

Press a post in the list to edit it, or the trash can to delete it. Either way, the blog changes only after you press **Upload** or **Delete** in **Changes**. Until then, you can undo it.

Deleted posts and earlier versions stay in the commit history on GitHub. **Commit history** at the bottom of **Changes** lists the 15 most recent commits. Press one to see the posts and photos it changed. If you delete a post that has translation files, they are deleted too.

## Change About and blog settings

Press **Blog manager** in the left menu to see About and Blog settings. In **About**, edit your name, links and the text of the About page. In **Blog settings**, change the title, share image and favicon, and turn languages, comments, view counts and ads on or off. On a phone, both are in the bottom menu.

They also appear in **Changes**, and the blog changes only after you press **Apply**. After you apply blog settings, press **Revert** under **Published** to go back to the previous settings. Posts you uploaded since then stay.

For the steps to turn on comments and ads, see [Add a domain, comments and ads]({{site.url}}/posts/domain-and-features/).

## Common shortcuts

On a Mac, press `⌘` instead of `Ctrl`.

| Shortcut | What it does |
| :-- | :-- |
| `Ctrl` + `S` | Save. The blog changes only after you upload |
| `Ctrl` + `Enter` | Go to upload |
| `Ctrl` + `F` | Find and replace in the text |
| `Ctrl` + `B` | Bold |
| `Ctrl` + `K` | Link |
| `Alt` + `↑` `↓` | Move the line |

The rest are in the **Shortcuts** tab on a computer.
