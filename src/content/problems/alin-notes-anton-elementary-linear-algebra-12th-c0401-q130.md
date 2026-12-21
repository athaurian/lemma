---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 130
question_label: "7.3 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q130.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

14. $5x^2 + 4xy + 5y^2 = 9$

## Hint

The coefficient matrix is symmetric with equal diagonal entries, so the rotation that diagonalizes it is the $45^\circ$ rotation.

## Solution

The matrix of the quadratic part is
$$A = \begin{bmatrix} 5 & 2 \\ 2 & 5 \end{bmatrix},$$
with eigenvalues $7$ and $3$ (trace $10$, determinant $21$). Both are positive, so the conic is an **ellipse**.

Here $a = c = 5$, so
$$\cot 2\theta = \frac{a - c}{2b} = 0,$$
which gives $2\theta = 90^\circ$ and $\theta = 45^\circ$. With
$$x = \frac{u - v}{\sqrt{2}}, \qquad y = \frac{u + v}{\sqrt{2}},$$
substitution gives $7u^2 + 3v^2 = 9$, that is
$$\frac{u^2}{9/7} + \frac{v^2}{3} = 1.$$
