---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, substitute numbers for the $\times$'s so that $A$ is skew-Hermitian.

19. $A = \begin{bmatrix} 0 & i & 2-3i \\ \times & 0 & 1 \\ \times & \times & 4i \end{bmatrix}$

## Hint

Skew-Hermitian means $A^{*} = -A$, so $a_{ji} = -\overline{a_{ij}}$ for $i \neq j$ and the diagonal entries are pure imaginary or zero.

## Solution

For a skew-Hermitian matrix, $a_{ji} = -\overline{a_{ij}}$, so $a_{21} = -\overline{a_{12}} = -\overline{i} = i$, $a_{31} = -\overline{a_{13}} = -\overline{(2-3i)} = -(2+3i) = -2-3i$, and $a_{32} = -\overline{a_{23}} = -\overline{1} = -1$.

The diagonal entries $0, 0, 4i$ are pure imaginary or zero, as required. Hence
$$A = \begin{bmatrix} 0 & i & 2-3i \\ i & 0 & 1 \\ -2-3i & -1 & 4i \end{bmatrix}.$$
