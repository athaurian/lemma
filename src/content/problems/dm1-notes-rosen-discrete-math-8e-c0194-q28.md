---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 28
question_label: "2.4 #28"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

Let $a_n$ be the $n$th term of the sequence $1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, \dots$, constructed by including the integer $k$ exactly $k$ times. Show that $a_n = \lfloor \sqrt{2n} + \tfrac12 \rfloor$.

## Hint

The integer $k$ occupies positions $T_{k-1} + 1$ through $T_k$, where $T_k = k(k+1)/2$. Show that $\sqrt{2n}$ lies strictly between $k - \tfrac12$ and $k + \tfrac12$ exactly on that range.

## Solution

Let $T_k = 1 + 2 + \cdots + k = \dfrac{k(k+1)}{2}$ and $T_0 = 0$. The number $k$ occupies the $k$ positions $T_{k-1} + 1, \dots, T_k$. So for a given $n$ there is a unique $k \ge 1$ with

$$
T_{k-1} = \frac{k(k-1)}{2} < n \le \frac{k(k+1)}{2} = T_k.
$$

Multiplying by 2, $k^2 - k < 2n \le k^2 + k$. Since $2n$ is an integer, $k^2 - k + 1 \le 2n \le k^2 + k$.

Lower bound: $k^2 - k + 1 > \left(k - \tfrac12\right)^2 = k^2 - k + \tfrac14$, so $2n > \left(k - \tfrac12\right)^2$ and $\sqrt{2n} > k - \tfrac12$.

Upper bound: $k^2 + k < \left(k + \tfrac12\right)^2 = k^2 + k + \tfrac14$, so $\sqrt{2n} < k + \tfrac12$.

Therefore $\sqrt{2n} + \tfrac12 \in (k, k+1)$, hence

$$
\lfloor \sqrt{2n} + \tfrac12 \rfloor = k = a_n.
$$
