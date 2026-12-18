---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q79"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 79
question_label: "2.5 #31"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that $\mathbb{Z}^+ \times \mathbb{Z}^+$ is countable by showing that the polynomial function $f: \mathbb{Z}^+ \times \mathbb{Z}^+ \to \mathbb{Z}^+$ with $f(m, n) = \dfrac{(m + n - 2)(m + n - 1)}{2} + m$ is one-to-one and onto.

## Hint

On the diagonal $m + n = d + 2$, the value is $T_d + m$ with $T_d = d(d+1)/2$ and $1 \le m \le d+1$. The ranges on consecutive diagonals are consecutive intervals of positive integers.

## Solution

Let $T_d = \dfrac{d(d+1)}{2}$ for $d \ge 0$ and put $d = m + n - 2$. Then

$$
f(m, n) = \frac{(m+n-2)(m+n-1)}{2} + m = T_d + m.
$$

On the diagonal $d$ (that is, $m + n = d + 2$) we have $1 \le m \le d + 1$, so the values are exactly

$$
T_d + 1, T_d + 2, \dots, T_d + d + 1 = T_{d+1}.
$$

The intervals $(T_d, T_{d+1}]$ for $d = 0, 1, 2, \dots$ partition $\mathbb{Z}^+$, because $T_0 = 0$ and $T_{d+1} = T_d + d + 1$.

Onto: given $N \in \mathbb{Z}^+$, find the unique $d$ with $T_d < N \le T_{d+1}$, set $m = N - T_d$ and $n = d + 2 - m$. Then $1 \le m \le d+1$ implies $n \ge 1$, and $f(m,n) = N$.

One-to-one: if $f(m,n) = f(m',n') = N$, both pairs lie in the same diagonal interval, so $d = d'$. Then $T_d + m = T_d + m'$ gives $m = m'$ and hence $n = n'$.
