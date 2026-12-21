---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q155.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29-30, find all values of $k$ for which the quadratic form is positive definite.

30. $3x_1^2 + x_2^2 + 2x_3^2 - 2x_1x_3 + 2kx_2x_3$

## Hint

The matrix is $A = \begin{bmatrix} 3 & 0 & -1 \\ 0 & 1 & k \\ -1 & k & 2 \end{bmatrix}$.

## Solution

The matrix is
$$A = \begin{bmatrix} 3 & 0 & -1 \\ 0 & 1 & k \\ -1 & k & 2 \end{bmatrix}.$$
The leading principal minors are
$$3 > 0, \qquad \begin{vmatrix} 3 & 0 \\ 0 & 1 \end{vmatrix} = 3 > 0, \qquad \det A = 5 - 3k^2.$$
By Theorem 7.3.4(a) the form is positive definite exactly when $5 - 3k^2 > 0$, that is, $|k| < \sqrt{5/3}$.
