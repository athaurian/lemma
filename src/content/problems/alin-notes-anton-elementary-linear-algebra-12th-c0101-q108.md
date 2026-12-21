---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

Find the quadratic polynomial whose graph passes through the points $(0, 0)$, $(-1, 1)$, and $(1, 1)$.

## Hint

Write $p(x) = ax^2 + bx + c$ and impose the three point conditions.

## Solution

With $p(x) = ax^2 + bx + c$:
$$\begin{aligned} c &= 0 \\ a - b + c &= 1 \\ a + b + c &= 1 \end{aligned}$$
From $c = 0$: $a - b = 1$ and $a + b = 1$. Adding gives $2a = 2$, so $a = 1$ and $b = 0$. Therefore
$$p(x) = x^2.$$
