---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Devise a method for finding two $n \times n$ matrices that are not similar. Use your method to find two $3 \times 3$ matrices that are not similar.

## Hint

Similar matrices share every similarity invariant, so any two matrices that differ in one invariant cannot be similar.

## Solution

Method: pick any similarity invariant, such as the trace, the determinant, the rank, or the characteristic polynomial, and choose two matrices whose values of that invariant differ. Since similar matrices have equal invariants, the two matrices cannot be similar.

Example:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
Here $\operatorname{rank}(A) = 3$ while $\operatorname{rank}(B) = 2$, and also $\det(A) = 1$ while $\det(B) = 0$. Rank and determinant are similarity invariants, so $A$ and $B$ are not similar.
