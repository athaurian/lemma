---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 2
question_label: "7.5 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 456 / book p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find $A^{*}$.
$$A = \begin{bmatrix} 2i & 1-i & -1+i \\ 4 & 5-7i & -i \end{bmatrix}$$

## Hint

Swap rows with columns, then replace each entry by its complex conjugate.

## Solution

Transposing $A$ gives a $3 \times 2$ matrix, and conjugating each entry gives
$$A^{*} = \begin{bmatrix} -2i & 4 \\ 1+i & 5+7i \\ -1-i & i \end{bmatrix}.$$
