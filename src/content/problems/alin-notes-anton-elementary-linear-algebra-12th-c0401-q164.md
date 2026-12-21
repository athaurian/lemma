---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 164
question_label: "7.4 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q164.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the method of Example 2 to find the maximum and minimum values of $x^2 + xy + 2y^2$ subject to the constraint $x^2 + 3y^2 = 16$.

## Hint

Substitute $u = x$ and $v = \sqrt{3}y$ so that $u^2 + v^2 = 16$, then find the eigenvalues of the matrix of the resulting quadratic form.

## Solution

Let $u = x$ and $v = \sqrt{3}y$, so $y = \frac{v}{\sqrt{3}}$. Then
$$u^2 + v^2 = x^2 + 3y^2 = 16$$
and
$$x^2 + xy + 2y^2 = u^2 + \frac{1}{\sqrt{3}}uv + \frac{2}{3}v^2 = \mathbf{w}^T B\mathbf{w}, \qquad B = \begin{bmatrix} 1 & \frac{1}{2\sqrt{3}} \\ \frac{1}{2\sqrt{3}} & \frac{2}{3} \end{bmatrix}.$$
The characteristic polynomial of $B$ is $\lambda^2 - \frac{5}{3}\lambda + \frac{7}{12}$, so its eigenvalues are $\frac{7}{6}$ and $\frac{1}{2}$. On the circle $\|\mathbf{w}\| = 4$ the extreme values are $16$ times these eigenvalues:
$$\text{maximum } 16 \cdot \frac{7}{6} = \frac{56}{3}, \qquad \text{minimum } 16 \cdot \frac{1}{2} = 8.$$
The maximizing points satisfy $y = \frac{x}{3}$, which gives $(x, y) = \pm\left(2\sqrt{3}, \frac{2\sqrt{3}}{3}\right)$. The minimizing points satisfy $y = -x$, which gives $(x, y) = (2, -2)$ and $(-2, 2)$.
