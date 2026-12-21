---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 125
question_label: "7.3 Exercise 9"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, express the quadratic equation in the matrix form $x^{T}Ax + Kx + f = 0$, where $x^{T}Ax$ is the associated quadratic form and $K$ is an appropriate matrix.

9. a. $2x^2 + xy + x - 6y + 2 = 0$

b. $y^2 + 7x - 8y - 5 = 0$

## Hint

Collect the quadratic terms into a symmetric matrix $A$, the linear terms into a row matrix $K$, and the constant into $f$.

## Solution

**a.** The quadratic part $2x^2 + xy$ has matrix $A = \begin{bmatrix} 2 & 1/2 \\ 1/2 & 0 \end{bmatrix}$. The linear part $x - 6y$ gives $K = [1 \ -6]$, and $f = 2$:
$$[x \ y]\begin{bmatrix} 2 & 1/2 \\ 1/2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} + [1 \ -6]\begin{bmatrix} x \\ y \end{bmatrix} + 2 = 0.$$

**b.** The quadratic part $y^2$ has matrix $A = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$. The linear part $7x - 8y$ gives $K = [7 \ -8]$, and $f = -5$:
$$[x \ y]\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} + [7 \ -8]\begin{bmatrix} x \\ y \end{bmatrix} - 5 = 0.$$
