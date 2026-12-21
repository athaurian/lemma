---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 25
question_label: "7.5 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q25.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, show that $A$ is normal.
$$A = \begin{bmatrix} 1+2i & 2+i & -2-i \\ 2+i & 1+i & -i \\ -2-i & -i & 1+i \end{bmatrix}$$

## Hint

A matrix is normal when $AA^{*} = A^{*}A$. Compute both products.

## Solution

Because $A$ is symmetric, $A^{*} = \overline{A}^{T} = \overline{A}$. Direct computation gives
$$AA^{*} = A\overline{A} = \begin{bmatrix} 15 & 8 & -8 \\ 8 & 8 & -7 \\ -8 & -7 & 8 \end{bmatrix} = \overline{A}A = A^{*}A,$$
so $A$ is normal.
