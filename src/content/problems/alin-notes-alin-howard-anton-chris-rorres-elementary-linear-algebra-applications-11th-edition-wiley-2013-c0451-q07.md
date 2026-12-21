---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, substitute numbers for the $\times$'s so that $A$ is Hermitian.

4. $A = \begin{bmatrix} 2 & 0 & 3+5i \\ \times & -4 & -i \\ \times & \times & 6 \end{bmatrix}$

## Hint

Hermitian means $A = A^{*}$, so each entry below the main diagonal must be the complex conjugate of the matching entry above it.

## Solution

The conditions $a_{ji} = \overline{a_{ij}}$ give $a_{21} = \overline{a_{12}} = \overline{0} = 0$, $a_{31} = \overline{a_{13}} = \overline{3+5i} = 3-5i$, and $a_{32} = \overline{a_{23}} = \overline{-i} = i$. The diagonal entries $2, -4, 6$ are real, as required. Hence
$$A = \begin{bmatrix} 2 & 0 & 3+5i \\ 0 & -4 & -i \\ 3-5i & i & 6 \end{bmatrix}$$
is Hermitian.
