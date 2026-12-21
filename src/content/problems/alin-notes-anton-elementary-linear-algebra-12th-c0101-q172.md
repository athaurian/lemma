---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q172.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 138)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, evaluate the determinant of the given matrix. If the matrix is invertible, use Equation (2) to find its inverse.

$$\begin{bmatrix} 4 & 1 \\ 8 & 2 \end{bmatrix}$$

## Hint

For a $2 \times 2$ matrix, $\det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$. A zero determinant means the matrix has no inverse.

## Solution

$$\det(A) = (4)(2) - (1)(8) = 8 - 8 = 0.$$

Because the determinant is zero, the matrix is not invertible, so no inverse exists. One can see this directly as well: the second row is twice the first row.
