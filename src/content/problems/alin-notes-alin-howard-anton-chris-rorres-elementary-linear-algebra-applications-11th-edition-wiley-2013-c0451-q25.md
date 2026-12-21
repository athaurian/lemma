---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, show that $A$ is not skew-Hermitian for any choice of the $\times$'s.

(a) $A = \begin{bmatrix} i & \times & 2-3i \\ \times & 0 & 1+i \\ 2+3i & -1-i & \times \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & -i & 4+7i \\ \times & 0 & \times \\ -4-7i & \times & 1 \end{bmatrix}$

## Hint

For a skew-Hermitian matrix, $a_{ji} = -\overline{a_{ij}}$ and every diagonal entry is zero or pure imaginary.

## Solution

(a) The entries $a_{13} = 2-3i$ and $a_{31} = 2+3i$ are fixed. Skew-Hermitian requires $a_{31} = -\overline{a_{13}} = -(2+3i) = -2-3i$, but $2+3i \neq -2-3i$. So no choice of the $\times$'s works.

(b) The diagonal entry $a_{33} = 1$ is fixed. Every diagonal entry of a skew-Hermitian matrix is zero or pure imaginary, and $1$ is neither, so $A$ is never skew-Hermitian.
