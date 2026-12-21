---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 45
question_label: "45"
language: "en"
topics:
  - "determinants"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

45. (a) Prove that $\det(\overline{A}) = \overline{\det(A)}$.

(b) Use the result in part (a) and the fact that a square matrix and its transpose have the same determinant to prove that $\det(A^{*}) = \overline{\det(A)}$.

## Hint

For (a), expand the determinant along a row and use that conjugation respects sums and products. For (b), use $A^{*} = \overline{A}^{T}$.

## Solution

(a) Expanding along the first row,
$$\det(A) = \sum_{j=1}^{n} (-1)^{1+j} a_{1j} M_{1j},$$
where $M_{1j}$ is the determinant of the minor obtained by deleting row $1$ and column $j$. Conjugating,
$$\overline{\det(A)} = \sum_{j=1}^{n} (-1)^{1+j} \overline{a_{1j}}\,\overline{M_{1j}}.$$
By induction on $n$ (the case $n = 1$ is $\overline{a_{11}} = \overline{a_{11}}$), $\overline{M_{1j}}$ is the corresponding minor determinant of $\overline{A}$, so the sum is exactly $\det(\overline{A})$.

(b) Since $A^{*} = \overline{A}^{T}$ and a matrix has the same determinant as its transpose,
$$\det(A^{*}) = \det\left(\overline{A}^{T}\right) = \det\left(\overline{A}\right) = \overline{\det(A)},$$
where the last equality is part (a).
