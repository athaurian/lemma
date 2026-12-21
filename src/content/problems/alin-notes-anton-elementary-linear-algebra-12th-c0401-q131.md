---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 131
question_label: "7.3 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q131.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

15. $11x^2 + 24xy + 4y^2 - 15 = 0$

## Hint

Diagonalize the symmetric matrix $\begin{bmatrix} 11 & 12 \\ 12 & 4 \end{bmatrix}$ of the quadratic part. Its eigenvalues have opposite signs, which fixes the type of conic.

## Solution

The matrix of the quadratic part is
$$A = \begin{bmatrix} 11 & 12 \\ 12 & 4 \end{bmatrix},$$
with trace $15$ and determinant $-100$, so its eigenvalues are $20$ and $-5$. Opposite signs mean the conic is a **hyperbola**.

The angle satisfies
$$\cot 2\theta = \frac{a - c}{2b} = \frac{11 - 4}{24} = \frac{7}{24}.$$
Take $\cos 2\theta = 7/25$ and $\sin 2\theta = 24/25$. Then $\cos\theta = 4/5$ and $\sin\theta = 3/5$, so $\theta \approx 36.87^\circ$. With
$$x = \frac{4u - 3v}{5}, \qquad y = \frac{3u + 4v}{5},$$
substitution gives $20u^2 - 5v^2 = 15$, that is
$$\frac{u^2}{3/4} - \frac{v^2}{3} = 1.$$
