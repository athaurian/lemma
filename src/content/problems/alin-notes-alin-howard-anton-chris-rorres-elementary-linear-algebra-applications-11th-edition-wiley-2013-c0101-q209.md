---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(c)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $A$ and $B$ are square matrices of the same size and $A$ is invertible, then $\det(A^{-1}BA) = \det(B)$.

## Hint

Split the determinant of the product and use $\det(A^{-1}) = 1/\det(A)$.

## Solution

By multiplicativity of the determinant,
$$\det(A^{-1}BA) = \det(A^{-1})\det(B)\det(A) = \frac{1}{\det(A)}\det(B)\det(A) = \det(B).$$
The statement is true. It reflects the fact that similar matrices have equal determinants.
