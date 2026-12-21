---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q222"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q222.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^{T})$.

$$A = \begin{bmatrix} -2 & 3 \\ 1 & 4 \end{bmatrix}$$

## Hint

Compute the $2 \times 2$ determinant of $A$ and of its transpose, then compare the two values.

## Solution

For a $2 \times 2$ matrix, $\det\begin{bmatrix} p & q \\ r & s \end{bmatrix} = ps - qr$. Hence

$$\det(A) = (-2)(4) - (3)(1) = -8 - 3 = -11.$$

The transpose is $A^{T} = \begin{bmatrix} -2 & 1 \\ 3 & 4 \end{bmatrix}$, so

$$\det(A^{T}) = (-2)(4) - (1)(3) = -8 - 3 = -11.$$

Both determinants equal $-11$, which verifies that $\det(A) = \det(A^{T})$.
