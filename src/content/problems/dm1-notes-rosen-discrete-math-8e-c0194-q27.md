---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 27
question_label: "2.4 #27"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

Show that if $a_n$ denotes the $n$th positive integer that is not a perfect square, then $a_n = n + \{\sqrt{n}\}$, where $\{x\}$ denotes the integer closest to the real number $x$.

## Hint

Count non-squares up to $m$: there are $m - \lfloor\sqrt{m}\rfloor$ of them. If $k$ is the nearest integer to $\sqrt{n}$ and $m = n + k$, check that $m$ lies strictly between $k^2$ and $(k+1)^2$.

## Solution

Fix $n \ge 1$. Let $k$ be the integer nearest to $\sqrt{n}$ and set $m = n + k$. Since $n$ is an integer and $\sqrt{n}$ is never exactly a half-integer, $| \sqrt{n} - k | < \tfrac12$, hence

$$
k^2 - k + \tfrac14 < n < k^2 + k + \tfrac14.
$$

Because $n$ is an integer this forces $k^2 - k + 1 \le n \le k^2 + k$. Adding $k$,

$$
k^2 + 1 \le m = n + k \le k^2 + 2k < (k+1)^2.
$$

So $k^2 < m < (k+1)^2$, which means $m$ is not a perfect square and $\lfloor \sqrt{m} \rfloor = k$.

The number of positive non-squares not exceeding $m$ is $m$ minus the number of perfect squares at most $m$, namely $m - \lfloor \sqrt{m} \rfloor = m - k = n$. Therefore $m$ is exactly the $n$th positive non-square, that is,

$$
a_n = m = n + k = n + \{\sqrt{n}\}.
$$
