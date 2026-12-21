---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

Find the quadratic polynomial whose graph passes through the points $(1, 1)$, $(2, 2)$, and $(3, 5)$.

## Hint

Write $p(x) = ax^2 + bx + c$ and impose the three point conditions.

## Solution

With $p(x) = ax^2 + bx + c$:
$$\begin{aligned} a + b + c &= 1 \\ 4a + 2b + c &= 2 \\ 9a + 3b + c &= 5 \end{aligned}$$
Subtracting the first equation from the second gives $3a + b = 1$, and subtracting it from the third gives $8a + 2b = 4$. Their difference is $5a + b = 3$. Subtracting these two gives $2a = 2$, hence $a = 1$, $b = -2$, and $c = 2$. Therefore
$$p(x) = x^2 - 2x + 2.$$
