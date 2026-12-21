---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 150
question_label: "7.3 Exercise 34"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q150.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

34. The graph in an $xyz$-coordinate system of an equation of form $ax^2 + by^2 + cz^2 = 1$ in which $a$, $b$, and $c$ are positive is a surface called a central ellipsoid in standard position (see the accompanying figure). This is the three-dimensional generalization of the ellipse $ax^2 + by^2 = 1$ in the $xy$-plane. The intersections of the ellipsoid $ax^2 + by^2 + cz^2 = 1$ with the coordinate axes determine three line segments called the axes of the ellipsoid. If a central ellipsoid is rotated about the origin so two or more of its axes do not coincide with any of the coordinate axes, then the resulting equation will have one or more cross product terms.

a. Show that the equation
$$\frac{4}{3}x^2 + \frac{4}{3}y^2 + \frac{4}{3}z^2 + \frac{4}{3}xy + \frac{4}{3}xz + \frac{4}{3}yz = 1$$
represents an ellipsoid, and find the lengths of its axes. [Suggestion: Write the equation in the form $x^{T}Ax = 1$ and make an orthogonal change of variable to eliminate the cross product terms.]

b. What property must a symmetric $3 \times 3$ matrix have in order for the equation $x^{T}Ax = 1$ to represent an ellipsoid?

## Hint

For (a), assemble the symmetric matrix $A$ by halving the cross coefficients, then orthogonally diagonalize it. For (b), think about what the equation becomes in eigen-coordinates.

## Solution

**a.** The symmetric matrix of the equation is
$$A = \begin{bmatrix} 4/3 & 2/3 & 2/3 \\ 2/3 & 4/3 & 2/3 \\ 2/3 & 2/3 & 4/3 \end{bmatrix} = \frac{2}{3}I + \frac{2}{3}J,$$
where $J$ is the all-ones matrix. The eigenvalues of $J$ are $3$ (once) and $0$ (twice), so the eigenvalues of $A$ are
$$\frac{2}{3} + \frac{2}{3}\cdot 3 = \frac{8}{3} \text{ for } (1, 1, 1), \qquad \frac{2}{3} \text{ twice on } x_1 + x_2 + x_3 = 0.$$
All are positive, so after an orthogonal change of variable $x = Pu$ the equation becomes
$$\frac{8}{3}u_1^2 + \frac{2}{3}u_2^2 + \frac{2}{3}u_3^2 = 1, \qquad \text{that is} \qquad \frac{u_1^2}{3/8} + \frac{u_2^2}{3/2} + \frac{u_3^2}{3/2} = 1.$$
This is an ellipsoid with semi-axes $\sqrt{3/8}$, $\sqrt{3/2}$, and $\sqrt{3/2}$. The lengths of its axes are twice those values:
$$\sqrt{\frac{3}{2}} = \frac{\sqrt{6}}{2} \text{ along } (1, 1, 1), \qquad \sqrt{6} \text{ (twice) in the plane } x_1 + x_2 + x_3 = 0.$$

**b.** The matrix $A$ must be positive definite, meaning all of its eigenvalues are positive. In eigen-coordinates the equation is $\lambda_1u_1^2 + \lambda_2u_2^2 + \lambda_3u_3^2 = 1$, which is a bounded ellipsoid exactly when $\lambda_1$, $\lambda_2$, $\lambda_3 > 0$.
