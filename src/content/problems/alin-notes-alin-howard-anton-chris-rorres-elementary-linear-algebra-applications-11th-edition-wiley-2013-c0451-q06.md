---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, substitute numbers for the $\times$'s so that $A$ is Hermitian.

3. $A = \begin{bmatrix} 1 & i & 2-3i \\ \times & -3 & 1 \\ \times & \times & 2 \end{bmatrix}$

## Hint

A matrix is Hermitian when $A = A^{*}$, that is, $a_{ji} = \overline{a_{ij}}$ for every pair $i, j$.

## Solution

For $A$ to be Hermitian we need $a_{ji} = \overline{a_{ij}}$, which gives $a_{21} = \overline{a_{12}} = \overline{i} = -i$, $a_{31} = \overline{a_{13}} = \overline{2-3i} = 2+3i$, and $a_{32} = \overline{a_{23}} = \overline{1} = 1$.

The diagonal entries $1, -3, 2$ are real, as required. Hence
$$A = \begin{bmatrix} 1 & i & 2-3i \\ -i & -3 & 1 \\ 2+3i & 1 & 2 \end{bmatrix}$$
is Hermitian.
