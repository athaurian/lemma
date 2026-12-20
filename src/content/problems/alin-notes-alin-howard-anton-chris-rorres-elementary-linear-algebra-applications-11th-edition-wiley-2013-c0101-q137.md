---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 9–14, evaluate the determinant of the matrix by first reducing the matrix to row echelon form and then using some combination of row operations and cofactor expansion.

$$\begin{bmatrix} 2 & 1 & 3 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{bmatrix}$$

## Hint

Interchange the first two rows to put a $1$ in the pivot position, then eliminate below it.

## Solution

Interchange rows 1 and 2 (the determinant changes sign):
$$\begin{vmatrix} 2 & 1 & 3 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{vmatrix} = -\begin{vmatrix} 1 & 0 & 1 & 1 \\ 2 & 1 & 3 & 1 \\ 0 & 2 & 1 & 0 \\ 0 & 1 & 2 & 3 \end{vmatrix}.$$
Apply $R_2 \leftarrow R_2 - 2R_1$, then $R_3 \leftarrow R_3 - 2R_2$ and $R_4 \leftarrow R_4 - R_2$:
$$-\begin{vmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & -1 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 1 & 4 \end{vmatrix}.$$
Finally $R_4 \leftarrow R_4 + R_3$ gives an upper triangular matrix:
$$-\begin{vmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & -1 \\ 0 & 0 & -1 & 2 \\ 0 & 0 & 0 & 6 \end{vmatrix} = -(1)(1)(-1)(6) = 6.$$

## Rubric Notes

Official answer (Answers to Exercises, page 748): $6$.
