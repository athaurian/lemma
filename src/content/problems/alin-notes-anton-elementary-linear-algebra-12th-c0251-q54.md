---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 54
question_label: "4.5 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

The accompanying figure shows a rectangular xy-coordinate system determined by the unit basis vectors $\mathbf{i}$ and $\mathbf{j}$ and an $x'y'$-coordinate system determined by unit basis vectors $\mathbf{u}_1$ and $\mathbf{u}_2$. Find the $x'y'$-coordinates of the points whose xy-coordinates are given.

a. $(\sqrt{3}, 1)$

b. $(1, 0)$

c. $(0, 1)$

d. $(a, b)$

![x and y axes with u1 at 30 degrees above the x axis and u2 along the y axis](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0251-q54-fig1.svg)

## Hint

The $x'y'$-coordinates are the coefficients in $(x, y) = x'\mathbf{u}_1 + y'\mathbf{u}_2$, where $x'$ is measured along $\mathbf{u}_1$ and $y'$ along $\mathbf{u}_2$.

## Solution

From the figure, $\mathbf{u}_1$ makes an angle of $30^\circ$ with the $x$-axis and $\mathbf{u}_2$ points along the $y$-axis, so
$$\mathbf{u}_1 = (\cos 30^\circ, \sin 30^\circ) = \left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right), \qquad \mathbf{u}_2 = (0, 1).$$
For a point with xy-coordinates $(x, y)$ we need $x'\mathbf{u}_1 + y'\mathbf{u}_2 = (x, y)$, that is,
$$x = \frac{\sqrt{3}}{2}x', \qquad y = \frac{1}{2}x' + y'.$$
Hence $x' = \frac{2x}{\sqrt{3}}$ and $y' = y - \frac{x}{\sqrt{3}}$.

**a.** $(x, y) = (\sqrt{3}, 1)$ gives $x' = 2$, $y' = 1 - 1 = 0$, so the $x'y'$-coordinates are $(2, 0)$.

**b.** $(1, 0)$ gives $\left(\frac{2\sqrt{3}}{3}, -\frac{\sqrt{3}}{3}\right)$.

**c.** $(0, 1)$ gives $(0, 1)$.

**d.** $(a, b)$ gives $\left(\frac{2a}{\sqrt{3}}, b - \frac{a}{\sqrt{3}}\right)$.
