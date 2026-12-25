---
title: "Code, math and diagrams"
description: "How to write code, math and Mermaid diagrams, and how they look"
---

Write what is in a **Write this** box and you get what is right below it. You can copy it straight into your post.

## Code

Wrap the code in three backticks (`) and name the language on the opening line. You can add a file name on the line right below.

````markdown
```ts
export const add = (a: number, b: number) => a + b;
```
{: file="add.ts" }
````
{: file="Write this" }

```ts
export const add = (a: number, b: number) => a + b;
```
{: file="add.ts" }

## Math

For large, centered math, wrap it in `$$` and leave a blank line above and below. Inside a sentence, wrap it in a single `$`.

```markdown
$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

Inside a sentence, it looks like $a^2 + b^2 = c^2$.
```
{: file="Write this" }

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

Inside a sentence, it looks like $a^2 + b^2 = c^2$.

> Math appears only after you turn on **Use math** in **Post info**. If you write the post as a file, add `math: true` to the front matter.
{: .prompt-info }

## Diagrams

Wrap it like code and write `mermaid` where the language goes.

````markdown
```mermaid
graph LR
  A[Write a post] --> B[Commit to main]
  B --> C[Check and build]
  C --> D[Live on the blog]
```
````
{: file="Write this" }

```mermaid
graph LR
  A[Write a post] --> B[Commit to main]
  B --> C[Check and build]
  C --> D[Live on the blog]
```

> Diagrams appear only after you turn on **Use diagrams** in **Post info**. If you write the post as a file, add `mermaid: true` to the front matter.
{: .prompt-info }

## What else you can add

These three are only a part. Code works in other languages too, such as `java`, `python` and `sql`, and diagrams come in [many kinds](https://mermaid.js.org/intro/){: target="_blank" } besides flowcharts. You can also add these.

- **Text**: Heading, Bold, Colored emphasis, Strikethrough, Link
- **Lists**: Numbered list, To-do list, Definition
- **Boxes**: Quote, Callout, Collapsible section, Table
- **Image**: Image with a set size, Image with a caption, Image per theme
- **For studying**: Fill in the blank, Footnote

You do not have to memorize them. While writing in the post manager, press **`/`** at the start of a line or after a space to open the list, and choose one to insert it. Keep typing, as in `/table`, to search. The **Syntax** tab has every form with an example. For more, see [Write in the post manager]({{site.url}}/posts/writing-in-admin/).
