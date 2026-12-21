---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

16. $x^2 + xy + y^2 = \frac{1}{2}$

## Hint

The matrix $\begin{bmatrix} 1 & 1/2 \\ 1/2 & 1 \end{bmatrix}$ has eigenvalues $3/2$ and $1/2$.

## Solution

$A = \begin{bmatrix} 1 & 1/2 \\ 1/2 & 1 \end{bmatrix}$ has eigenvalues $3/2$ and $1/2$ with orthonormal eigenvectors $\frac{1}{\sqrt{2}}(1,1)$ and $\frac{1}{\sqrt{2}}(-1,1)$. Taking
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad \det P = 1,$$
the equation becomes $\frac{3}{2}x'^2 + \frac{1}{2}y'^2 = \frac{1}{2}$, or
$$3x'^2 + y'^2 = 1,$$
an ellipse. The angle is $\theta = 45^\circ$.
