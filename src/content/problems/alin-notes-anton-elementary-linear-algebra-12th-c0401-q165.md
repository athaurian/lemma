---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 165
question_label: "7.4 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q165.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, draw the unit circle and the level curves corresponding to the given quadratic form. Show that the unit circle intersects each of these curves in exactly two places, label the intersection points, and verify that the constrained extrema occur at those points.

$$5x^2 - y^2$$

## Hint

The level curves are hyperbolas. Substitute $y^2 = 1 - x^2$ on the unit circle to see the range of the form.

## Solution

The level curves of $q(x,y) = 5x^2 - y^2$ are the hyperbolas $5x^2 - y^2 = k$. On the unit circle $y^2 = 1 - x^2$, so
$$q = 5x^2 - (1 - x^2) = 6x^2 - 1, \qquad 0 \le x^2 \le 1,$$
and hence $-1 \le q \le 5$.

The level curve $k = 5$ meets the circle where $x^2 = 1$ and $y = 0$, that is at $(\pm 1, 0)$, and there $q = 5$ is the maximum. The level curve $k = -1$ meets the circle where $x = 0$ and $y^2 = 1$, that is at $(0, \pm 1)$, and there $q = -1$ is the minimum. These two curves are tangent to the circle and intersect it in exactly two points each, which verifies where the constrained extrema occur.

For a level curve with $-1 < k < 5$ the intersection points satisfy $x^2 = \frac{k+1}{6}$ and $y^2 = \frac{5-k}{6}$, giving four points, two on each branch of the hyperbola. As $k$ approaches $5$ or $-1$ these collapse to the two tangency points above.
