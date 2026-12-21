---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-anton-12e-es44"
question_number: 212
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q212.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 250)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the vectors are linearly independent or are linearly dependent in $\mathbb{R}^3$.

(a) $(-3, 0, 4)$, $(5, -1, 2)$, $(1, 1, 3)$

(b) $(-2, 0, 1)$, $(3, 2, 5)$, $(6, -1, 1)$, $(7, 0, -2)$

## Hint

For three vectors in $\mathbb{R}^3$, check the determinant of the matrix they form. Four vectors in $\mathbb{R}^3$ are always dependent.

## Solution

(a) $\det \begin{bmatrix} -3 & 0 & 4 \\ 5 & -1 & 2 \\ 1 & 1 & 3 \end{bmatrix} = -3(-3 - 2) + 4(5 + 1) = 15 + 24 = 39 \neq 0$, so the vectors are linearly independent.

(b) Four vectors in the $3$-dimensional space $\mathbb{R}^3$ are always linearly dependent.
