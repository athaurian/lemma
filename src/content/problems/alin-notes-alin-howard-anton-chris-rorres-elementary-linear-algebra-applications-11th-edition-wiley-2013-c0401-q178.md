---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q178.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, find the critical points of $f$, if any, and classify them as
relative maxima, relative minima, or saddle points.

13. $f(x, y) = x^3 - 3xy - y^3$

## Hint

Solve $f_x = 3x^2 - 3y = 0$ and $f_y = -3x - 3y^2 = 0$, then check the Hessian.

## Solution

$f_x = 3x^2 - 3y$ and $f_y = -3x - 3y^2$. From $y = x^2$ and $x = -y^2$ we get $x = -x^4$, so $x = 0$ or $x = -1$. The critical points are $(0,0)$ and $(-1,1)$.

The Hessian is $H = \begin{bmatrix} 6x & -3 \\ -3 & -6y \end{bmatrix}$.
- At $(0,0)$: $H = \begin{bmatrix} 0 & -3 \\ -3 & 0 \end{bmatrix}$ with eigenvalues $\pm 3$, so $(0,0)$ is a saddle point.
- At $(-1,1)$: $H = \begin{bmatrix} -6 & -3 \\ -3 & -6 \end{bmatrix}$ with eigenvalues $-3$ and $-9$, so $(-1,1)$ is a relative maximum.
