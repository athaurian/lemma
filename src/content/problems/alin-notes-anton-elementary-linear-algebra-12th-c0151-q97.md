---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q97.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

17. Let $\mathbf{u} = (1, -1, 3, 5)$ and $\mathbf{v} = (2, 1, 0, -3)$. Find scalars $a$ and $b$ so that $a\mathbf{u} + b\mathbf{v} = (1, -4, 9, 18)$.

## Hint

Equate components and use the equation that involves only $a$.

## Solution

Equating components:

$$a + 2b = 1, \quad -a + b = -4, \quad 3a = 9, \quad 5a - 3b = 18.$$

The third equation gives $a = 3$. Then $a + 2b = 1$ gives $b = -1$. Checking: $-3 - 1 = -4$ and $15 + 3 = 18$. So $a = 3$ and $b = -1$.
