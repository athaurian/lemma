---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q117.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, find all values of $c$, if any, for which the given matrix is invertible.
$$\begin{bmatrix}c&c&c\\1&c&c\\1&1&c\end{bmatrix}$$

## Hint

Compute the determinant and see where it is nonzero.

## Solution

The determinant is
$$\det=c(c^2-c)-c(c-c)+c(1-c)=c^3-2c^2+c=c(c-1)^2.$$
The matrix is invertible exactly when $c(c-1)^2\neq0$, that is, for all $c\neq0,1$.
