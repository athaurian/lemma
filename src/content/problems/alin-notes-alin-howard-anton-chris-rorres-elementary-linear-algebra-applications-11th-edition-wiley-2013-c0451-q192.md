---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q192.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, use a property from Table 1 to show that the matrices $A$ and $B$ are not similar.

2. (a) $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 1 & 0 \end{bmatrix}$
(b) $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}$

## Hint

Similar matrices share every similarity invariant: determinant, trace, rank, nullity, eigenvalues and characteristic polynomial. Compute one that differs.

## Solution

(a) $B$ has two equal rows, so $\det(B) = 0$. For $A$,
$$\det(A) = 1\cdot(1\cdot 0 - 0\cdot 0) - 1\cdot(1\cdot 0 - 0\cdot 1) + 1\cdot(1\cdot 0 - 1\cdot 1) = -1 \ne 0.$$
Since similar matrices have equal determinants, $A$ and $B$ are not similar.

(b) $\operatorname{tr}(A) = 1 + 1 + 0 = 2$, while $\operatorname{tr}(B) = 0 + 0 + 0 = 0$. Since similar matrices have equal traces, $A$ and $B$ are not similar.
