---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

11. $A = \begin{bmatrix} 4 & 2 & 8 \\ -2 & 1 & -4 \\ 3 & 1 & 6 \end{bmatrix}$

## Hint

Expand the determinant along the first row and simplify each $2 \times 2$ determinant before adding.

## Solution

Expanding along the first row,
$$\det(A) = \begin{vmatrix} 4 & 2 & 8 \\ -2 & 1 & -4 \\ 3 & 1 & 6 \end{vmatrix} = 4\begin{vmatrix} 1 & -4 \\ 1 & 6 \end{vmatrix} - 2\begin{vmatrix} -2 & -4 \\ 3 & 6 \end{vmatrix} + 8\begin{vmatrix} -2 & 1 \\ 3 & 1 \end{vmatrix}.$$
Each $2 \times 2$ determinant is
$$\begin{vmatrix} 1 & -4 \\ 1 & 6 \end{vmatrix} = 6 + 4 = 10, \qquad \begin{vmatrix} -2 & -4 \\ 3 & 6 \end{vmatrix} = -12 + 12 = 0, \qquad \begin{vmatrix} -2 & 1 \\ 3 & 1 \end{vmatrix} = -2 - 3 = -5,$$
so
$$\det(A) = 4(10) - 2(0) + 8(-5) = 40 - 40 = 0.$$
Since $\det(A) = 0$, the matrix $A$ is not invertible.

## Rubric Notes

Official answer key: Not invertible.
