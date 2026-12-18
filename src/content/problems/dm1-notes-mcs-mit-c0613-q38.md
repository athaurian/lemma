---
id: "dm1-notes-mcs-mit-c0613-q38"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 38
question_label: "14.38"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 659-660)"
has_diagram: false
---

## Problem

(a) Define a function $f: \mathbb{N} \to \mathbb{R}$ such that $f(n) = \Theta(n^2)$ and $\operatorname{NOT}(f(n) \sim n^2)$. Explain why your function satisfies these conditions.

(b) Define a function $g: \mathbb{N} \to \mathbb{R}$ such that $g(n) = O(n^2)$, $g(n) \ne \Theta(n^2)$, $g(n) \ne o(n^2)$, and $n = O(g(n))$, and explain why your example works.

## Hint

For (a) a constant multiple of $n^2$ already works. For (b) you need a function trapped between $n$ and $n^2$ whose ratio to $n^2$ neither stays bounded away from 0 nor tends to 0, for example one that oscillates between $n$ and $n^2$.

## Solution

(a) Take $f(n) = 2n^2$ (any $f(n) = c\,n^2$ with $c \neq 1$ works). Then $f(n)/n^2 = 2$, so $f = \Theta(n^2)$ since the ratio is bounded above and below by positive constants. But $f(n)/n^2 \not\to 1$, so $f \not\sim n^2$.

(b) Take

$$g(n) = \begin{cases} n^2 & n \text{ even}\\ n & n \text{ odd}\end{cases}$$

Then:

- $g(n) = O(n^2)$: $g(n)/n^2 \le 1$ for all $n$.
- $g(n) \ne \Theta(n^2)$: along odd $n$, $g(n)/n^2 = 1/n \to 0$, so no positive constant bounds $g$ below by $n^2$.
- $g(n) \ne o(n^2)$: along even $n$, $g(n)/n^2 = 1$, so the ratio does not tend to 0.
- $n = O(g(n))$: $g(n) \ge n$ for every $n$.
