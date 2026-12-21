---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 182
question_label: "7.4 Technology Exercise T3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q182.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The accompanying figure shows the intersection of the surface $z = x^2 + 4y^2$ (called an elliptic paraboloid) and the surface $x^2 + y^2 = 1$ (called a right circular cylinder). Find the highest and lowest points on the curve of intersection.

## Hint

On the cylinder $x^2 + y^2 = 1$, substitute $x^2 = 1 - y^2$ into $z = x^2 + 4y^2$ and maximize over $-1 \le y \le 1$.

## Solution

A point on the curve of intersection satisfies both $x^2 + y^2 = 1$ and $z = x^2 + 4y^2$. Substituting $x^2 = 1 - y^2$ gives
$$z = (1 - y^2) + 4y^2 = 1 + 3y^2, \qquad -1 \le y \le 1.$$
This is smallest when $y = 0$, giving $z = 1$ and $x = \pm 1$, and largest when $y = \pm 1$, giving $z = 4$ and $x = 0$.

Hence the lowest points are $(\pm 1, 0, 1)$ and the highest points are $(0, \pm 1, 4)$.
