---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 117
question_label: "7.3 Exercise 1"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, express the quadratic form in the matrix notation $x^{T}Ax$, where $A$ is a symmetric matrix.

1. a. $3x_1^2 + 7x_2^2$

b. $4x_1^2 - 9x_2^2 - 6x_1x_2$

c. $9x_1^2 - x_2^2 + 4x_3^2 + 6x_1x_2 - 8x_1x_3 + x_2x_3$

## Hint

The diagonal entry $a_{ii}$ is the coefficient of $x_i^2$, and the coefficient of $x_ix_j$ for $i \neq j$ is $2a_{ij}$, so split each cross term evenly between $a_{ij}$ and $a_{ji}$.

## Solution

**a.** $3x_1^2 + 7x_2^2 = x^{T}Ax$ with
$$A = \begin{bmatrix} 3 & 0 \\ 0 & 7 \end{bmatrix}.$$

**b.** The cross coefficient is $-6$, so $a_{12} = a_{21} = -3$ and
$$A = \begin{bmatrix} 4 & -3 \\ -3 & -9 \end{bmatrix}.$$

**c.** Here $a_{12} = 3$, $a_{13} = -4$, and $a_{23} = 1/2$, so
$$A = \begin{bmatrix} 9 & 3 & -4 \\ 3 & -1 & 1/2 \\ -4 & 1/2 & 4 \end{bmatrix}.$$
