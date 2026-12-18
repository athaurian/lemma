---
id: "dm1-notes-mcs-mit-c0303-q007"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 7
question_label: "8.7"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 325-326 / book pp. 317-318)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let
$$f_0, f_1, f_2, \ldots, f_k, \ldots$$
be an infinite sequence of (not necessarily different) nonnegative real-valued total functions $f_k: \mathbb{N} \to \mathbb{R}^{\ge 0}$. Define the function $s: \mathbb{N} \to \mathbb{R}^{\ge 0}$ by the rule:
$$s(n) := \sum_{k \le \sqrt{n}} f_k(n).$$

(a) There is a function $b(k)$ such that from $b(k)$ on, $s$ is at least as big as $f_k$:
$$\forall k\, \forall n \ge b(k): s(n) \ge f_k(n).$$
Which functions of $k$ below are examples of a possible $b(k)$?

- i $k$
- ii $\sqrt{k}$
- iii $\sqrt{n}$
- iv $n^2$
- v $k^2$
- vi $k^3$
- vii $2^k$

(b) Which properties of the sequence of $f_k$'s ensures that $s$ does not appear in the sequence?

- i $f_7$ is positive ($\forall n: f_7(n) > 0$).
- ii $f_7$ is positive infinitely often ($\forall k \exists n: f_7(n) > 0$).
- iii $f_7$ has no upper bound.
- iv $f_7(n) = n^2$.
- v $f_7$ and $f_8$ are positive.
- vi $f_7$ and $f_8$ are positive infinitely often (not necessarily at the same places),
- vii neither $f_7$ nor $f_8$ has an upper bound.

## Hint

For part (a), the sum contains $f_k(n)$ exactly when $k \le \sqrt{n}$, that is, when $n \ge k^2$. For part (b), to rule out $s = f_j$ it is enough to find, for each $j$, one argument $n$ where a second positive summand makes $s(n) > f_j(n)$.

## Solution

(a) All summands are nonnegative. Fix $k$ and suppose $n \ge k^2$. Then $k \le \sqrt{n}$, so the index $k$ occurs in the sum and
$$s(n) = \sum_{j \le \sqrt{n}} f_j(n) \ge f_k(n).$$
So $b(k) := k^2$ works.

The list entries are checked one by one.

- i $k$: fails. Take $n = k$ (for $k \ge 2$). Then $\sqrt{n} = \sqrt{k} < k$ and the sum need not contain $f_k(n)$.
- ii $\sqrt{k}$: fails for the same reason, since $\sqrt{k} \le k$.
- iii $\sqrt{n}$: not a function of $k$ alone, so it cannot serve as $b(k)$.
- iv $n^2$: not a function of $k$ alone either.
- v $k^2$: works.
- vi $k^3$: works, since $k^3 \ge k^2$ for every $k \ge 1$ (and $0 \ge 0$ at $k = 0$).
- vii $2^k$: works for $k \ge 4$ because $2^k \ge k^2$ there, but it fails at $k = 3$, where $2^3 = 8 < 9 = 3^2$. So it is not an example for all $k$.

(b) We must show $s \ne f_j$ for every $j$.

- i fails. Let $f_7(n) := 1$ and $f_k(n) := 0$ for $k \ne 7$. Then $s(n) = 1 = f_7(n)$ for $n \ge 49$.
- ii fails with the same example, since $f_7$ is positive everywhere.
- iii fails with $f_7(n) := n$ and all other $f_k := 0$. Then $s(n) = n = f_7(n)$ for $n \ge 49$.
- iv fails with $f_7(n) := n^2$ and all other $f_k := 0$.
- v works. Fix $j$ and take $n \ge \max(64, j^2)$. Both $7$ and $8$ are at most $\sqrt{n}$, so $s(n) \ge f_7(n) + f_8(n)$. If $j \ne 7$ then $s(n) \ge f_j(n) + f_7(n) > f_j(n)$. If $j = 7$ then $s(n) \ge f_7(n) + f_8(n) > f_7(n)$. Hence $s \ne f_j$ for every $j$.
- vi works. Fix $j$. If $j \ne 7$, pick $n \ge \max(49, j^2)$ with $f_7(n) > 0$. Then $s(n) \ge f_j(n) + f_7(n) > f_j(n)$. If $j = 7$, pick $n \ge 64$ with $f_8(n) > 0$. Then $s(n) \ge f_7(n) + f_8(n) > f_7(n)$.
- vii works. Fix $j$. If $j \ne 7$, pick $n \ge \max(49, j^2)$ with $f_7(n) > f_j(n)$, possible because $f_7$ has no upper bound. Then $s(n) \ge f_7(n) > f_j(n)$. If $j = 7$, pick $n \ge 64$ with $f_8(n) > 0$. Then $s(n) \ge f_7(n) + f_8(n) > f_7(n)$.

So the answers to (b) are v, vi, and vii.
