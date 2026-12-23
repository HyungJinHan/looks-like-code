---
title: "Code, math and diagrams"
description: "How highlighted code, math and Mermaid diagrams look"
---

## Code

Name the language to get colors. You can add a file name too.

```ts
export function binarySearch(numbers: number[], target: number) {
  let [low, high] = [0, numbers.length - 1];
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (numbers[middle] === target) return middle;
    if (numbers[middle] < target) low = middle + 1;
    else high = middle - 1;
  }
  return -1;
}
```
{: file="binary-search.ts" }

## Math

Add `math: true` to the front matter.

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

## Diagrams

Add `mermaid: true` to the front matter.

```mermaid
graph LR
  A[Write a post] --> B[Commit to main]
  B --> C[Check and build]
  C --> D[Live on the blog]
```
