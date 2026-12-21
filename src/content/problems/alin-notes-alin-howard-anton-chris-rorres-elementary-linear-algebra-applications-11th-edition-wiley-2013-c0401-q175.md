---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, draw the unit circle and the level curves corresponding to the given quadratic form. Show that the unit circle intersects each of these curves in exactly two places, label the intersection points, and verify that the constrained extrema occur at those points.

10. $xy$

## Hint

On the unit circle substitute $y = \pm\sqrt{1-x^2}$ and solve $xy = k$.

## Solution

The matrix is $\begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ with eigenvalues $1/2$ and $-1/2$, so the constrained maximum is $1/2$ at $\frac{1}{\sqrt{2}}(\pm 1, \pm 1)$ with equal signs, and the minimum is $-1/2$ at $\frac{1}{\sqrt{2}}(\pm 1, \mp 1)$ with opposite signs.

For a level curve $xy = k$ with $-1/2 < k < 1/2$, a point on the unit circle satisfies $x^2y^2 = k^2$ and $x^2 + y^2 = 1$, so $x^2$ and $y^2$ are roots of $t^2 - t + k^2 = 0$:
$$t = \frac{1 \pm \sqrt{1 - 4k^2}}{2}.$$
These are distinct positive numbers when $|k| < 1/2$, giving exactly two points on the circle, $\pm(\sqrt{t_+}, \operatorname{sign}(k)\sqrt{t_-})$. At $k = 1/2$ the curve touches the circle at $\frac{1}{\sqrt{2}}(\pm 1, \pm 1)$ (maximum) and at $k = -1/2$ at $\frac{1}{\sqrt{2}}(\pm 1, \mp 1)$ (minimum).
