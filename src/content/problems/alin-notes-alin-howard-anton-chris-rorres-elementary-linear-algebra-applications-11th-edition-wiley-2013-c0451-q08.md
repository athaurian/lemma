---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, show that $A$ is not Hermitian for any choice of the $\times$'s.

(a) $A = \begin{bmatrix} 1 & i & 2-3i \\ -i & -3 & \times \\ 2-3i & \times & \times \end{bmatrix}$

(b) $A = \begin{bmatrix} \times & \times & 3+5i \\ 0 & i & -i \\ 3-5i & i & \times \end{bmatrix}$

## Hint

Hermitian matrices need real diagonal entries and must satisfy $a_{ji} = \overline{a_{ij}}$. Find one position where this fails no matter what the $\times$'s are.

## Solution

(a) The entries $a_{13} = 2-3i$ and $a_{31} = 2-3i$ do not depend on any $\times$. Hermitian requires $a_{31} = \overline{a_{13}} = 2+3i$, which is impossible since $2-3i \neq 2+3i$. So no choice of the $\times$'s makes $A$ Hermitian.

(b) The diagonal entry $a_{22} = i$ is fixed. A Hermitian matrix has real diagonal entries, and $i$ is not real, so $A$ is not Hermitian for any choice of the $\times$'s.
