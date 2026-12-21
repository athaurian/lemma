---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q98.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

18. Let $\mathbf{u} = (2, 1, 0, 1, -1)$ and $\mathbf{v} = (-2, 3, 1, 0, 2)$. Find scalars $a$ and $b$ so that $a\mathbf{u} + b\mathbf{v} = (-8, 8, 3, -1, 7)$.

## Hint

Equate components: one equation determines $b$, another determines $a$.

## Solution

Equating components:

$$2a - 2b = -8, \quad a + 3b = 8, \quad b = 3, \quad a = -1, \quad -a + 2b = 7.$$

The third gives $b = 3$ and the fourth gives $a = -1$. Checking: $2(-1) - 2(3) = -8$, $-1 + 9 = 8$, and $1 + 6 = 7$. So $a = -1$ and $b = 3$.
