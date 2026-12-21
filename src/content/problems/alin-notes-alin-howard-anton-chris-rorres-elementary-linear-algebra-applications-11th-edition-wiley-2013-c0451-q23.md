---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, substitute numbers for the $\times$'s so that $A$ is skew-Hermitian.

20. $A = \begin{bmatrix} 0 & 0 & 3-5i \\ \times & 0 & -i \\ \times & \times & 0 \end{bmatrix}$

## Hint

Use $a_{ji} = -\overline{a_{ij}}$ below the diagonal. The diagonal is already zero.

## Solution

Skew-Hermitian requires $a_{ji} = -\overline{a_{ij}}$, so $a_{21} = -\overline{a_{12}} = -\overline{0} = 0$, $a_{31} = -\overline{a_{13}} = -\overline{(3-5i)} = -(3+5i) = -3-5i$, and $a_{32} = -\overline{a_{23}} = -\overline{(-i)} = -i$.

Hence
$$A = \begin{bmatrix} 0 & 0 & 3-5i \\ 0 & 0 & -i \\ -3-5i & -i & 0 \end{bmatrix}.$$
