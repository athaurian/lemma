---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, show that $A$ is not skew-Hermitian for any choice of the $\times$'s.

(a) $A = \begin{bmatrix} 0 & i & 2-3i \\ -i & 0 & \times \\ 2+3i & \times & \times \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & \times & 3-5i \\ \times & 2i & -i \\ -3+5i & i & 3i \end{bmatrix}$

## Hint

A skew-Hermitian matrix satisfies $A^{*} = -A$: off-diagonal entries must satisfy $a_{ji} = -\overline{a_{ij}}$ and diagonal entries must be pure imaginary or zero.

## Solution

(a) The fixed entries $a_{13} = 2-3i$ and $a_{31} = 2+3i$ violate the skew-Hermitian condition, which would require $a_{31} = -\overline{a_{13}} = -(2+3i) = -2-3i$. Since $2+3i \neq -2-3i$, no choice of the $\times$'s works.

(b) The diagonal entry $a_{11} = 1$ is fixed. Every diagonal entry of a skew-Hermitian matrix is zero or pure imaginary, and $1$ is neither, so $A$ is never skew-Hermitian.
