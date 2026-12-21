---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q173.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 138)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, evaluate the determinant of the given matrix. If the matrix is invertible, use Equation (2) to find its inverse.

$$\begin{bmatrix} -5 & 7 \\ -7 & -2 \end{bmatrix}$$

## Hint

For a $2 \times 2$ matrix, $\det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$, and when the determinant is nonzero the inverse is $\frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

## Solution

The determinant is

$$\det(A) = (-5)(-2) - (7)(-7) = 10 + 49 = 59.$$

Since $59 \neq 0$, $A$ is invertible, and Equation (2) gives

$$A^{-1} = \frac{1}{59} \begin{bmatrix} -2 & -7 \\ 7 & -5 \end{bmatrix} = \begin{bmatrix} -\frac{2}{59} & -\frac{7}{59} \\ \frac{7}{59} & -\frac{5}{59} \end{bmatrix}.$$
