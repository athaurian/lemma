---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, show that $A$ is not Hermitian for any choice of the $\times$'s.

(a) $A = \begin{bmatrix} 1 & 1+i & \times \\ 1+i & 7 & \times \\ 6-2i & \times & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & \times & 3+5i \\ \times & 3 & 1-i \\ 3-5i & \times & 2+i \end{bmatrix}$

## Hint

Check the diagonal entries for realness and compare a fixed pair $a_{ij}$, $a_{ji}$ with the condition $a_{ji} = \overline{a_{ij}}$.

## Solution

(a) Here $a_{12} = 1+i$ and $a_{21} = 1+i$. Hermitian requires $a_{21} = \overline{a_{12}} = 1-i$, and $1+i \neq 1-i$. These entries are fixed, so $A$ is never Hermitian.

(b) The diagonal entry $a_{33} = 2+i$ is fixed and not real, while every diagonal entry of a Hermitian matrix is real. So $A$ is not Hermitian for any choice of the $\times$'s.
