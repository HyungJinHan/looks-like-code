---
title: "コード、数式、グラフ"
description: "コードの色分けと数式、Mermaid のグラフがどう見えるか"
---

## コード

言語を書くと色が付きます。ファイル名も付けられます。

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

## 数式

ファイルの先頭に `math: true` を書きます。

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

## グラフ

ファイルの先頭に `mermaid: true` を書きます。

```mermaid
graph LR
  A[記事を書く] --> B[main にコミット]
  B --> C[チェックとビルド]
  C --> D[ブログに表示]
```
