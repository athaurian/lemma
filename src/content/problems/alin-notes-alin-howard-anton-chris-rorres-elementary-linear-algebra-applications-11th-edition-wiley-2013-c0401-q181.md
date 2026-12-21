---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q181.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, find the critical points of $f$, if any, and classify them as
relative maxima, relative minima, or saddle points.

16. $f(x, y) = x^3 + y^3 - 3x - 3y$

## Hint

$f_x = 3x^2 - 3$ and $f_y = 3y^2 - 3$, giving four critical points.

## Solution

$f_x = 3x^2 - 3$ and $f_y = 3y^2 - 3$, so $x = \pm 1$ and $y = \pm 1$: the critical points are $(1,1)$, $(1,-1)$, $(-1,1)$, $(-1,-1)$.

The Hessian is $H = \begin{bmatrix} 6x & 0 \\ 0 & 6y \end{bmatrix}$.
- At $(1,1)$: eigenvalues $6, 6$, so a relative minimum.
- At $(-1,-1)$: eigenvalues $-6, -6$, so a relative maximum.
- At $(1,-1)$: eigenvalues $6, -6$, so a saddle point.
- At $(-1,1)$: eigenvalues $-6, 6$, so a saddle point.
