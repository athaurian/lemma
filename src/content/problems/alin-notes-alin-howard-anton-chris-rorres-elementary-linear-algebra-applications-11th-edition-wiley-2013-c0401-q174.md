---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 9
question_label: "9"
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

9. $5x^2 - y^2$

## Hint

On the unit circle substitute $y^2 = 1 - x^2$, so the form equals $6x^2 - 1$.

## Solution

The matrix is $\begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$ with eigenvalues $5$ and $-1$, so the constrained maximum is $5$ at $(\pm 1, 0)$ and the minimum is $-1$ at $(0, \pm 1)$.

For a level curve $5x^2 - y^2 = k$ with $-1 < k < 5$, a point on the unit circle satisfies $y^2 = 1 - x^2$, hence
$$5x^2 - (1 - x^2) = 6x^2 - 1 = k, \qquad x^2 = \frac{k+1}{6}.$$
Since $0 < x^2 < 1$, there are exactly two points,
$$\left(\pm\sqrt{\frac{k+1}{6}}, \mp\sqrt{\frac{5-k}{6}}\right),$$
where the signs of $x$ and $y$ are opposite because $y^2 = (5-k)/6$ with $y$ having either sign. For $k = 5$ the curve touches at $(\pm 1, 0)$ (maximum) and for $k = -1$ it touches at $(0, \pm 1)$ (minimum), so the constrained extrema occur where the level curves touch the circle.
