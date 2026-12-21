---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 166
question_label: "7.4 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q166.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, draw the unit circle and the level curves corresponding to the given quadratic form. Show that the unit circle intersects each of these curves in exactly two places, label the intersection points, and verify that the constrained extrema occur at those points.

$$xy$$

## Hint

The level curves are hyperbolas $xy = k$. On the unit circle, $(x + y)^2 = 1 + 2xy$ bounds the possible values of $k$.

## Solution

The level curves of $q(x,y) = xy$ are the hyperbolas $xy = k$. On the unit circle,
$$(x + y)^2 = x^2 + y^2 + 2xy = 1 + 2k,$$
so $1 + 2k \ge 0$ and $|k| \le \frac{1}{2}$.

The level curve $k = \frac{1}{2}$ meets the circle only where $x = y$, that is at $\pm\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$, and there $q = \frac{1}{2}$ is the maximum. The level curve $k = -\frac{1}{2}$ meets the circle only where $x = -y$, that is at $\pm\left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right)$, and there $q = -\frac{1}{2}$ is the minimum. These two curves are tangent to the circle and intersect it in exactly two points each, which verifies where the constrained extrema occur.

For a level curve with $|k| < \frac{1}{2}$ the intersection consists of four points, two on each branch of the hyperbola.
