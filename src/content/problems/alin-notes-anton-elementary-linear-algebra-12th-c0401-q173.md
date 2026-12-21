---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 173
question_label: "7.4 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q173.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A rectangle whose center is at the origin and whose sides are parallel to the coordinate axes is to be inscribed in the ellipse $x^2 + 25y^2 = 25$. Use the method of Example 2 to find nonnegative values of $x$ and $y$ that produce the inscribed rectangle with maximum area.

## Hint

The rectangle has vertices $(\pm x, \pm y)$ and area $4xy$. Substitute $u = x$ and $v = 5y$ to reduce the constraint to a circle.

## Solution

The vertices are $(\pm x, \pm y)$ with $x, y \ge 0$ on the ellipse, so the area is
$$A = (2x)(2y) = 4xy.$$
Let $u = x$ and $v = 5y$. Then $u^2 + v^2 = x^2 + 25y^2 = 25$ and $xy = \frac{uv}{5}$. On the circle of radius $5$, the form $uv$ has maximum
$$\frac{25}{2}$$
at $u = v = \frac{5}{\sqrt{2}}$ (the eigenvalues of $\begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ are $\pm\frac{1}{2}$). Hence $xy \le \frac{1}{5} \cdot \frac{25}{2} = \frac{5}{2}$ and the maximum area is
$$A = 4 \cdot \frac{5}{2} = 10,$$
attained at
$$x = \frac{5}{\sqrt{2}}, \qquad y = \frac{1}{\sqrt{2}}.$$
