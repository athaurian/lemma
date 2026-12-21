---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, identify the conic section represented by the equation by rotating axes to place the conic in standard position. Find an equation of the conic in the rotated coordinates, and find the angle of rotation.

13. $2x^2 - 4xy - y^2 + 8 = 0$

## Hint

The matrix is $\begin{bmatrix} 2 & -2 \\ -2 & -1 \end{bmatrix}$ with eigenvalues 3 and $-2$.

## Solution

$A = \begin{bmatrix} 2 & -2 \\ -2 & -1 \end{bmatrix}$ has eigenvalues $3$ and $-2$ with orthonormal eigenvectors $\frac{1}{\sqrt{5}}(2,-1)$ and $\frac{1}{\sqrt{5}}(1,2)$. With
$$P = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}, \qquad \det P = 1,$$
the equation becomes $3x'^2 - 2y'^2 = -8$, or
$$\frac{y'^2}{4} - \frac{x'^2}{8/3} = 1,$$
a hyperbola. Since the first column of $P$ is $(\cos\theta, \sin\theta) = (2/\sqrt{5}, -1/\sqrt{5})$, the angle is $\theta = -\arctan(1/2) \approx -26.57^\circ$.
