---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q154.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29-30, find all values of $k$ for which the quadratic form is positive definite.

29. $5x_1^2 + x_2^2 + kx_3^2 + 4x_1x_2 - 2x_1x_3 - 2x_2x_3$

## Hint

Write the matrix $A = \begin{bmatrix} 5 & 2 & -1 \\ 2 & 1 & -1 \\ -1 & -1 & k \end{bmatrix}$ and require all leading principal minors to be positive.

## Solution

The matrix is
$$A = \begin{bmatrix} 5 & 2 & -1 \\ 2 & 1 & -1 \\ -1 & -1 & k \end{bmatrix}.$$
The leading principal minors are
$$5 > 0, \qquad \begin{vmatrix} 5 & 2 \\ 2 & 1 \end{vmatrix} = 1 > 0, \qquad \det A = k - 2.$$
By Theorem 7.3.4(a) the form is positive definite exactly when $k - 2 > 0$, that is, $k > 2$.
