---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 3"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q46"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

19. The matrix in Exercise 3: $\begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}$

## Hint

Compute the determinant, then the nine cofactors, and transpose the cofactor matrix.

## Solution

From Exercise 3, $\det = 24 \neq 0$, so the inverse exists. The cofactor matrix is $\begin{bmatrix} 3 & 3 & 6 \\ -3 & 5 & -14 \\ -9 & -1 & -2 \end{bmatrix}$, so

$$\operatorname{adj}(A) = \begin{bmatrix} 3 & -3 & -9 \\ 3 & 5 & -1 \\ 6 & -14 & -2 \end{bmatrix}, \qquad A^{-1} = \frac{1}{24}\operatorname{adj}(A) = \begin{bmatrix} \frac{1}{8} & -\frac{1}{8} & -\frac{3}{8} \\ \frac{1}{8} & \frac{5}{24} & -\frac{1}{24} \\ \frac{1}{4} & -\frac{7}{12} & -\frac{1}{12} \end{bmatrix}.$$
