---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 35
question_label: "7.5 Exercise 35"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a $2 \times 2$ matrix that is both Hermitian and unitary and whose entries are not all real numbers.

## Hint

Such a matrix satisfies $A^{*} = A$ and $A^{2} = I$. Try a matrix with imaginary off-diagonal entries.

## Solution

Take
$$A = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix}.$$
It is Hermitian since $A^{*} = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix} = A$, and
$$AA^{*} = A^{2} = \begin{bmatrix} i(-i) & 0 \\ 0 & (-i)i \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$
so it is unitary. Its off-diagonal entries are not real.
