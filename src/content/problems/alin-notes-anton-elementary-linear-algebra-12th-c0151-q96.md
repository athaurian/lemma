---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q96.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

16. For what value(s) of $t$, if any, is the given vector parallel to $\mathbf{u} = (4, -1)$?

a. $(8t, -2)$ b. $(8t, 2t)$ c. $(1, t^2)$

## Hint

For each part, solve $(v_1, v_2) = k(4, -1)$ for both $k$ and $t$.

## Solution

a. $8t = 4k$ and $-2 = -k$ give $k = 2$, hence $8t = 8$ and $t = 1$.

b. $8t = 4k$ and $2t = -k$ give $k = -2t$, hence $8t = -8t$ and $t = 0$.

c. $1 = 4k$ gives $k = \frac{1}{4}$, but then $t^2 = -k = -\frac{1}{4}$, which is impossible for real $t$. No value works.
