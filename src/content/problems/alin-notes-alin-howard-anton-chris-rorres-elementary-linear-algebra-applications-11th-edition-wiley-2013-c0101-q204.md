---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

Prove that if $A$ is a square matrix, then $\det(A^{T}A) = \det(AA^{T})$.

## Hint

Use multiplicativity of the determinant and the fact that $\det(A^{T}) = \det(A)$.

## Solution

For a square matrix $A$ the products $A^{T}A$ and $AA^{T}$ are both defined and square. By multiplicativity of the determinant,
$$\det(A^{T}A) = \det(A^{T})\det(A), \qquad \det(AA^{T}) = \det(A)\det(A^{T}).$$
Since determinants are numbers, the two right-hand sides are equal, so
$$\det(A^{T}A) = \det(A)\det(A^{T}) = \det(AA^{T}).$$
Using $\det(A^{T}) = \det(A)$, both sides equal $\det(A)^{2}$.
