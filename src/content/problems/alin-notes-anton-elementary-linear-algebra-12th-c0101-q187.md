---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q187.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} -3 & 0 & 7 \\ 2 & 5 & 1 \\ -1 & 0 & 5 \end{bmatrix}$$

## Hint

The second column contains two zeros, so expand along it.

## Solution

Expanding along the second column $(0, 5, 0)^{T}$, only the middle entry contributes, with sign $(-1)^{2+2} = +1$:

$$\begin{aligned} \det(A) &= 5 \begin{vmatrix} -3 & 7 \\ -1 & 5 \end{vmatrix} \\ &= 5\left((-3)(5) - (7)(-1)\right) \\ &= 5(-15 + 7) = 5(-8) = -40. \end{aligned}$$
