---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 118
question_label: "7.3 Exercise 2"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the quadratic form in the matrix notation $x^{T}Ax$, where $A$ is a symmetric matrix.

2. a. $5x_1^2 + 5x_1x_2$

b. $-7x_1x_2$

c. $x_1^2 + x_2^2 - 3x_3^2 - 5x_1x_2 + 9x_1x_3$

## Hint

Put the coefficient of $x_i^2$ on the diagonal and halve each cross coefficient into the symmetric off-diagonal entries, since $x^{T}Ax = \sum_{i,j} a_{ij}x_ix_j$.

## Solution

**a.** $5x_1^2 + 5x_1x_2 = x^{T}Ax$ with
$$A = \begin{bmatrix} 5 & 5/2 \\ 5/2 & 0 \end{bmatrix}.$$
The cross coefficient is $5 = 2a_{12}$.

**b.** Here the only coefficient is the cross term $-7 = 2a_{12}$, so
$$A = \begin{bmatrix} 0 & -7/2 \\ -7/2 & 0 \end{bmatrix}.$$

**c.** The diagonal entries are $1, 1, -3$, and the cross coefficients give $a_{12} = -5/2$, $a_{13} = 9/2$, $a_{23} = 0$:
$$A = \begin{bmatrix} 1 & -5/2 & 9/2 \\ -5/2 & 1 & 0 \\ 9/2 & 0 & -3 \end{bmatrix}.$$
