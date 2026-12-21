---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 55
question_label: "4.5 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

The accompanying figure shows a rectangular xy-coordinate system and an $x'y'$-coordinate system with skewed axes. Assuming that 1-unit scales are used on all the axes, find the $x'y'$-coordinates of the points whose xy-coordinates are given.

a. $(1, 1)$

b. $(1, 0)$

c. $(0, 1)$

d. $(a, b)$

![x and y axes with the y' axis at 45 degrees from the y axis](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0251-q55-fig1.svg)

## Hint

Read the basis vectors of the skewed system from the figure: $\mathbf{u}_1$ along the $x$-axis and $\mathbf{u}_2$ at $45^\circ$ to the $y$-axis, then solve $(x, y) = x'\mathbf{u}_1 + y'\mathbf{u}_2$.

## Solution

From the figure the $x'$-axis coincides with the $x$-axis and the $y'$-axis makes a $45^\circ$ angle with the $y$-axis, so
$$\mathbf{u}_1 = (1, 0), \qquad \mathbf{u}_2 = (\cos 45^\circ, \sin 45^\circ) = \left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right).$$
For a point with xy-coordinates $(x, y)$,
$$(x, y) = x'(1, 0) + y'\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right),$$
so $y = \frac{\sqrt{2}}{2}y'$ and $x = x' + \frac{\sqrt{2}}{2}y'$. Hence $y' = \sqrt{2}y$ and $x' = x - y$.

**a.** $(1, 1)$ gives $(0, \sqrt{2})$.

**b.** $(1, 0)$ gives $(1, 0)$.

**c.** $(0, 1)$ gives $(-1, \sqrt{2})$.

**d.** $(a, b)$ gives $(a - b, \sqrt{2}\,b)$.
