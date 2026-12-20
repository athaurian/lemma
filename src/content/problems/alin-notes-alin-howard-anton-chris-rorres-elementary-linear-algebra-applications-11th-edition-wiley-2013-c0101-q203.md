---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

Prove that a square matrix $A$ is invertible if and only if $A^{T}A$ is invertible.

## Hint

Relate the null spaces of $A$ and $A^{T}A$ through $x^{T}A^{T}Ax = \lVert Ax \rVert^{2}$, or use $\det(A^{T}A) = \det(A)^{2}$ for square $A$.

## Solution

First suppose that $A$ is invertible. Then $\det(A) \neq 0$, and by multiplicativity and $\det(A^{T}) = \det(A)$,
$$\det(A^{T}A) = \det(A^{T})\det(A) = \det(A)^{2} \neq 0,$$
so $A^{T}A$ is invertible.

Conversely, suppose that $A^{T}A$ is invertible and that $Ax = 0$. Then $A^{T}Ax = A^{T}0 = 0$, and multiplying on the left by $(A^{T}A)^{-1}$ gives $x = 0$. Thus the null space of $A$ is $\{0\}$, so $A$ has full rank and is invertible (it is square).

The same argument also shows the converse direction directly: if $A^{T}A$ is invertible then $\det(A^{T}A) = \det(A)^{2} \neq 0$, hence $\det(A) \neq 0$.
