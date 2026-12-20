---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q181.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

14. $A = \begin{bmatrix} \sqrt{2} & -\sqrt{7} & 0 \\ 3\sqrt{2} & -3\sqrt{7} & 0 \\ 5 & -9 & 0 \end{bmatrix}$

## Hint

Look at the third column before expanding. A matrix with a zero column has determinant zero.

## Solution

Every entry of the third column is zero. Expanding along that column,
$$\det(A) = \begin{vmatrix} \sqrt{2} & -\sqrt{7} & 0 \\ 3\sqrt{2} & -3\sqrt{7} & 0 \\ 5 & -9 & 0 \end{vmatrix} = 0 \cdot C_{13} + 0 \cdot C_{23} + 0 \cdot C_{33} = 0.$$
Since $\det(A) = 0$, the matrix $A$ is not invertible. The first two columns are also proportional, since column 1 equals $(-\sqrt{2}/\sqrt{7})$ times column 2.
