---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q180.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-16, find the critical points of $f$, if any, and classify them as
relative maxima, relative minima, or saddle points.

15. $f(x, y) = x^2 + 2y^2 - x + y$

## Hint

The Hessian is constant and positive definite.

## Solution

$f_x = 2x - 1$ and $f_y = 4y + 1$, so the only critical point is $(1/2, -1/4)$. The Hessian is
$$H = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix},$$
which is positive definite, so $(1/2, -1/4)$ is a relative minimum.
