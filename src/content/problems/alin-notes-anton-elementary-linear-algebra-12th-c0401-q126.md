---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 126
question_label: "7.3 Exercise 10"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, express the quadratic equation in the matrix form $x^{T}Ax + Kx + f = 0$, where $x^{T}Ax$ is the associated quadratic form and $K$ is an appropriate matrix.

10. a. $x^2 - xy + 5x + 8y - 3 = 0$

b. $5xy = 8$

## Hint

For (b), move every term to the left side first. Then split each cross coefficient evenly between the two symmetric off-diagonal entries.

## Solution

**a.** The quadratic part $x^2 - xy$ has matrix $A = \begin{bmatrix} 1 & -1/2 \\ -1/2 & 0 \end{bmatrix}$. The linear part $5x + 8y$ gives $K = [5 \ 8]$, and $f = -3$:
$$[x \ y]\begin{bmatrix} 1 & -1/2 \\ -1/2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} + [5 \ 8]\begin{bmatrix} x \\ y \end{bmatrix} - 3 = 0.$$

**b.** The equation $5xy = 8$ is $5xy - 8 = 0$. The cross coefficient $5$ gives $A = \begin{bmatrix} 0 & 5/2 \\ 5/2 & 0 \end{bmatrix}$, with $K = [0 \ 0]$ and $f = -8$:
$$[x \ y]\begin{bmatrix} 0 & 5/2 \\ 5/2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} - 8 = 0.$$
