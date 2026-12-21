---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 155
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

(Calculus Required) Which of the following are subspaces of $\mathbb{R}^\infty$?

(a) All sequences of the form $\mathbf{v} = (v_1, v_2, \ldots, v_n, \ldots)$ such that $\lim_{n \to \infty} v_n = 0$.

(b) All convergent sequences (that is, all sequences of the form $\mathbf{v} = (v_1, v_2, \ldots, v_n, \ldots)$ such that $\lim_{n \to \infty} v_n$ exists).

(c) All sequences of the form $\mathbf{v} = (v_1, v_2, \ldots, v_n, \ldots)$ such that $\sum_{n=1}^{\infty} v_n = 0$.

(d) All sequences of the form $\mathbf{v} = (v_1, v_2, \ldots, v_n, \ldots)$ such that $\sum_{n=1}^{\infty} v_n$ converges.

## Hint

Use the limit laws for (a) and (b) and the linearity of convergent series for (c) and (d).

## Solution

All four are subspaces.

(a) If $v_n \to 0$ and $w_n \to 0$, then $v_n + w_n \to 0$ and $kv_n \to 0$, and the zero sequence converges to $0$.

(b) If $v_n \to L$ and $w_n \to M$, then $v_n + w_n \to L + M$ and $kv_n \to kL$, and the zero sequence converges.

(c) If $\sum v_n = 0$ and $\sum w_n = 0$ (absolutely or conditionally, as convergent series), then $\sum (v_n + w_n) = 0$ and $\sum kv_n = k\sum v_n = 0$, and the zero series has sum $0$.

(d) If $\sum v_n$ and $\sum w_n$ converge, then $\sum (v_n + w_n)$ and $\sum kv_n$ converge, and the zero series converges.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (b), (c), (d)
