---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 26
question_label: "7.5 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q26.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, show that $A$ is normal.
$$A = \begin{bmatrix} 2+2i & i & 1-i \\ i & -2i & 1-3i \\ 1-i & 1-3i & -3+8i \end{bmatrix}$$

## Hint

Compute $AA^{*}$ and $A^{*}A$ and compare them entry by entry.

## Solution

Because $A$ is symmetric, $A^{*} = \overline{A}^{T} = \overline{A}$. Direct computation gives
$$AA^{*} = A\overline{A} = \begin{bmatrix} 11 & 4 & -14 \\ 4 & 15 & -22 \\ -14 & -22 & 85 \end{bmatrix} = \overline{A}A = A^{*}A,$$
so $A$ is normal.
