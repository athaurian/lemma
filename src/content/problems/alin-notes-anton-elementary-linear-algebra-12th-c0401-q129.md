---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 129
question_label: "7.3 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

13. $2x^2 - 4xy - y^2 + 8 = 0$

## Hint

Write the quadratic part as $x^{T}Ax$. The eigenvalues of $A$ are the coefficients in the rotated coordinates, and their signs identify the conic.

## Solution

The matrix of the quadratic part is
$$A = \begin{bmatrix} 2 & -2 \\ -2 & -1 \end{bmatrix}.$$
It has trace $1$ and determinant $-6$, so its eigenvalues are $3$ and $-2$. Opposite signs mean the conic is a **hyperbola**.

The angle of rotation satisfies
$$\cot 2\theta = \frac{a - c}{2b} = \frac{2 - (-1)}{2(-2)} = -\frac{3}{4}.$$
Take $2\theta$ in $(0, \pi)$ with $\cos 2\theta = -3/5$ and $\sin 2\theta = 4/5$. Then $\cos\theta = 1/\sqrt{5}$ and $\sin\theta = 2/\sqrt{5}$, so $\theta \approx 63.43^\circ$. With
$$x = \frac{u - 2v}{\sqrt{5}}, \qquad y = \frac{2u + v}{\sqrt{5}},$$
substitution gives $-2u^2 + 3v^2 + 8 = 0$, that is
$$\frac{u^2}{4} - \frac{3v^2}{8} = 1.$$
