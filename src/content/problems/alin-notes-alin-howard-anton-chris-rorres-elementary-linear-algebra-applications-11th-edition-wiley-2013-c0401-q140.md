---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

15. $11x^2 + 24xy + 4y^2 - 15 = 0$

## Hint

The matrix $\begin{bmatrix} 11 & 12 \\ 12 & 4 \end{bmatrix}$ has eigenvalues 20 and $-5$.

## Solution

$A = \begin{bmatrix} 11 & 12 \\ 12 & 4 \end{bmatrix}$ has eigenvalues $20$ and $-5$ with orthonormal eigenvectors $\frac{1}{5}(4,3)$ and $\frac{1}{5}(3,-4)$. To keep $\det P = 1$ take
$$P = \frac{1}{5}\begin{bmatrix} 3 & 4 \\ -4 & 3 \end{bmatrix}, \qquad \det P = 1,$$
whose columns are the eigenvectors for $-5$ and $20$. The equation becomes $-5x'^2 + 20y'^2 = 15$, or
$$\frac{y'^2}{3/4} - \frac{x'^2}{3} = 1,$$
a hyperbola. Since the first column is $(\cos\theta,\sin\theta) = (3/5,-4/5)$, the angle is $\theta = -\arctan(4/3) \approx -53.13^\circ$.
