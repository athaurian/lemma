---
id: "dm1-notes-mcs-mit-c0613-q41"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 41
question_label: "14.41"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q41.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 661)"
has_diagram: false
---

## Problem

Recall that if $f$ and $g$ are nonnegative real-valued functions on $\mathbb{Z}^+$, then $f = O(g)$ iff there exist $c, n_0 \in \mathbb{Z}^+$ such that

$$\forall n \ge n_0:\ f(n) \le c\,g(n).$$

For each pair of functions $f$ and $g$ below, indicate the smallest $c \in \mathbb{Z}^+$, and for that smallest $c$, the smallest corresponding $n_0 \in \mathbb{Z}^+$, that would establish $f = O(g)$ by the definition given above. If there is no such $c$, write $\infty$.

| | | $c = $ | $n_0 = $ |
| --- | --- | --- | --- |
| (a) | $f(n) = 21\ln n^2$, $g(n) = n$ | | |
| (b) | $f(n) = n$, $g(n) = n\ln n$ | | |
| (c) | $f(n) = 2^n$, $g(n) = n^4\ln n$ | | |
| (d) | $f(n) = 3\sin\left(\dfrac{\pi(n-1)}{100}\right) + 2$, $g(n) = 0.2$ | | |

## Hint

For each pair compute the supremum of $|f(n)|/g(n)$ over the domain. The smallest integer $c$ is the ceiling of that supremum, and $n_0$ is the first index from which $c\,g(n) \ge f(n)$ holds forever.

## Solution

(a) $f(n) = 21\ln n^2 = 42\ln n$ and $g(n)=n$. The function $42\ln n/n$ is maximized over integers at $n=3$, with value $42\ln 3/3 \approx 15.38$, and it decreases afterwards. The smallest integer $c$ that works for all $n \ge 1$ is $c=\boxed{16}$, and then $n_0 = \boxed{1}$ (at $n=1$, $42\ln 1 = 0 \le 16$).

(b) $f(n)=n$, $g(n)=n\ln n$. Since $\ln n \ge 1$ exactly for $n \ge 3$, the smallest $c \in \mathbb{Z}^+$ is $c=\boxed{1}$ and then $n_0 = \boxed{3}$.

(c) $\boxed{\infty}$. Along $n=2^m$, $\dfrac{2^n}{n^4\ln n} = \dfrac{2^{2^m}}{2^{4m}\,m\ln 2} \to \infty$, so no constant $c$ bounds the ratio.

(d) $f(n) = 3\sin\left(\frac{\pi(n-1)}{100}\right)+2$ ranges over $[-1,5]$, so $|f(n)| \le 5$ and $\max |f| = 5$. With $g = 0.2$ we need $0.2c \ge 5$, so the smallest $c$ is $\boxed{25}$. Since the bound holds for every $n$, $n_0 = \boxed{1}$ (or $0$ if $0$ is counted in $\mathbb{Z}^+$).

Remark on (a): if one literally minimizes $c$ first and allows $n_0$ to be chosen afterwards, then even $c=1$ works, with $n_0=229$, because $42\ln n \le n$ for all $n \ge 229$. The table above reports the least $c$ that is valid uniformly from the start of the domain, which is the useful tight constant.
