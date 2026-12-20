---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 39
question_label: "39"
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

Prove that if $\det(A) = 1$ and all the entries in $A$ are integers, then all the entries in $A^{-1}$ are integers.

## Hint

Write $A^{-1} = \operatorname{adj}(A)/\det(A)$ and show that every cofactor of an integer matrix is an integer.

## Solution

Since $\det(A) = 1 \neq 0$, $A$ is invertible and
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \operatorname{adj}(A).$$
Each cofactor $C_{ij}$ of $A$ is the determinant of the $(n-1) \times (n-1)$ matrix obtained by deleting row $i$ and column $j$ from $A$. That submatrix has integer entries, and its determinant is a sum of products of those entries with signs, hence an integer. Therefore every entry of $\operatorname{adj}(A) = A^{-1}$ is an integer.
