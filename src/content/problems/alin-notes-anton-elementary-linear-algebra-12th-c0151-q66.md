---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q50"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

23. The matrix in Exercise 7: $\begin{bmatrix} 3 & 6 & 0 & 1 \\ -2 & 3 & 1 & 4 \\ 1 & 0 & -1 & 1 \\ -9 & 2 & -2 & 2 \end{bmatrix}$

## Hint

For a $4 \times 4$ matrix the adjoint needs sixteen cofactors. Compute the determinant first, then assemble the adjoint column by column.

## Solution

From Exercise 7, $\det = 329 \neq 0$, so the inverse exists. Computing the sixteen cofactors and transposing gives

$$\operatorname{adj}(A) = \begin{bmatrix} 10 & -2 & 52 & -27 \\ 55 & -11 & -43 & 16 \\ -21 & 70 & -175 & -42 \\ -31 & 72 & 102 & -15 \end{bmatrix},$$

so

$$A^{-1} = \frac{1}{329}\operatorname{adj}(A) = \begin{bmatrix} \frac{10}{329} & -\frac{2}{329} & \frac{52}{329} & -\frac{27}{329} \\ \frac{55}{329} & -\frac{11}{329} & -\frac{43}{329} & \frac{16}{329} \\ -\frac{3}{47} & \frac{10}{47} & -\frac{25}{47} & -\frac{6}{47} \\ -\frac{31}{329} & \frac{72}{329} & \frac{102}{329} & -\frac{15}{329} \end{bmatrix}.$$
