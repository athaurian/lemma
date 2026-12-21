---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q191.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, use a property from Table 1 to show that the matrices $A$ and $B$ are not similar.

1. (a) $A = \begin{bmatrix} 1 & 3 \\ 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}$
(b) $A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$, $B = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$

## Hint

Similar matrices share every similarity invariant: determinant, trace, rank, nullity, eigenvalues and characteristic polynomial. Compute two of them and compare.

## Solution

(a) $\det(A) = 1\cdot 1 - 3\cdot 1 = -2$, while $\det(B) = 1\cdot 1 - 2\cdot 1 = -1$. Since similar matrices have equal determinants, $A$ and $B$ are not similar.

(b) $\operatorname{tr}(A) = 1 + 2 = 3$, while $\operatorname{tr}(B) = -1 + (-1) = -2$. Since similar matrices have equal traces, $A$ and $B$ are not similar. (Equivalently, $B = -I$ has the single eigenvalue $-1$, whereas $A$ has eigenvalues $\frac{3 \pm \sqrt{5}}{2}$.)
