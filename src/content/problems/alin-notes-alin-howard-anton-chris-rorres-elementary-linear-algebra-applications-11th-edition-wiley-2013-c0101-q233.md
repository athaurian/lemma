---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q233"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q233.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Use the determinant to decide whether the matrices in Exercises 5-8 are invertible.

## Hint

Compute each determinant and test it against zero.

## Solution

The four matrices are

$$A_5 = \begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}, \quad A_6 = \begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}, \quad A_7 = \begin{bmatrix} 3 & 6 & 0 & 1 \\ -2 & 3 & 1 & 4 \\ 1 & 0 & -1 & 1 \\ -9 & 2 & -2 & 2 \end{bmatrix}, \quad A_8 = \begin{bmatrix} -1 & -2 & -3 & -4 \\ 4 & 3 & 2 & 1 \\ 1 & 2 & 3 & 4 \\ -4 & -3 & -2 & -1 \end{bmatrix}.$$

Their determinants are

$$\det(A_5) = -10, \quad \det(A_6) = -48, \quad \det(A_7) = 329, \quad \det(A_8) = 0.$$

A square matrix is invertible if and only if its determinant is nonzero, so $A_5$, $A_6$ and $A_7$ are invertible, while $A_8$ is not. For $A_8$ this also follows from $R_4 = -R_2$, which makes the rows linearly dependent.
