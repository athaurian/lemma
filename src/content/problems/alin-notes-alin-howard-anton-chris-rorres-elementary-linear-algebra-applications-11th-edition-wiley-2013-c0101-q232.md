---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q232"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the determinant to decide whether the matrices in Exercises 1-4 are invertible.

## Hint

A square matrix is invertible exactly when its determinant is nonzero.

## Solution

The four matrices are

$$A_1 = \begin{bmatrix} -4 & 2 \\ 3 & 3 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 7 & -1 \\ -2 & -6 \end{bmatrix}, \quad A_3 = \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}, \quad A_4 = \begin{bmatrix} -1 & -2 & -3 \\ -4 & -5 & -6 \\ -7 & -8 & -9 \end{bmatrix}.$$

Their determinants are

$$\det(A_1) = -18, \quad \det(A_2) = -44, \quad \det(A_3) = 24, \quad \det(A_4) = 0.$$

A square matrix is invertible if and only if its determinant is nonzero, so $A_1$, $A_2$ and $A_3$ are invertible, while $A_4$ is not. For $A_4$ this also follows from $R_3 = 2R_2 - R_1$, which makes the rows linearly dependent.

## Rubric Notes

Official answer key:
- The matrices in Exercises 1-3 are invertible
- The matrix in Exercise 4 is not
