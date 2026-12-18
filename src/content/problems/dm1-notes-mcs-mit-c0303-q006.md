---
id: "dm1-notes-mcs-mit-c0303-q006"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 6
question_label: "8.6"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 325 / book p. 317)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let
$$f_0, f_1, f_2, \ldots, f_k, \ldots$$
be an infinite sequence of positive real-valued total functions $f_k: \mathbb{N} \to \mathbb{R}^{+}$.

(a) A function from $\mathbb{N}$ to $\mathbb{R}$ that eventually gets bigger that every one of the $f_k$ is said to majorize the set of $f_k$'s. So finding a majorizing function is a different way than diagonalization to find a function that is not equal to any of the $f_k$'s. Given an explicit formula for a majorizing function $g: \mathbb{N} \to \mathbb{R}$ for the $f_k$'s, and indicate how big $n$ should be to ensure that $g(n) > f_k(n)$.

(b) Modify your answer to part (a), if necessary, to define a majorizing function $h$ that grows more rapidly than $f_k$ for every $k \in \mathbb{N}$, namely,
$$\lim_{n \to \infty} \frac{f_k(n)}{h(n)} = 0.$$
Explain why.

## Hint

For part (a), let $g(n)$ depend on $f_0(n)$ through $f_n(n)$. For part (b), multiply the majorizing function by a factor that tends to infinity, such as $n$.

## Solution

(a) Define
$$g(n) := 1 + \max_{k \le n} f_k(n).$$
The maximum is over finitely many values, and each $f_k$ is positive, so $g(n) > 0$. Fix $k$. For every $n \ge k$ the index $k$ appears in the maximum, so
$$g(n) \ge f_k(n) + 1 > f_k(n).$$
Thus $n \ge k$ suffices to ensure $g(n) > f_k(n)$, and $g$ majorizes the set of $f_k$'s.

(b) Define
$$h(n) := n \cdot g(n) = n \left(1 + \max_{k \le n} f_k(n)\right).$$
Fix $k$. For $n \ge k$,
$$0 \le \frac{f_k(n)}{h(n)} = \frac{f_k(n)}{n \left(1 + \max_{j \le n} f_j(n)\right)} \le \frac{f_k(n)}{n \left(1 + f_k(n)\right)} \le \frac{1}{n}.$$
As $n \to \infty$ the bound $1/n$ tends to $0$, so $\lim_{n \to \infty} f_k(n)/h(n) = 0$.

The factor $n$ is needed. Part (a) only guarantees $g(n) > f_k(n)$ eventually, and the ratio $f_k(n)/g(n)$ can stay bounded away from $0$. For example, if every $f_k$ equals the constant function $1$, then $g(n) = 2$ and $f_k(n)/g(n) = 1/2$. Multiplying by $n$ forces the ratio below $1/n$.
