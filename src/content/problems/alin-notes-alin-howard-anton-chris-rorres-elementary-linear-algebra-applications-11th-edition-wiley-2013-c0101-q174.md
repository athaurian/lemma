---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
difficulty: 1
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

7. $A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}$

## Hint

A square matrix is invertible exactly when its determinant is nonzero. Expand the determinant along a row or column with a zero.

## Solution

Expanding along the first row,
$$\det(A) = \begin{vmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{vmatrix} = 2\begin{vmatrix} -1 & 0 \\ 4 & 3 \end{vmatrix} - 5\begin{vmatrix} -1 & 0 \\ 2 & 3 \end{vmatrix} + 5\begin{vmatrix} -1 & -1 \\ 2 & 4 \end{vmatrix}.$$
The three $2 \times 2$ determinants are $-3$, $-3$ and $-2$, so
$$\det(A) = 2(-3) - 5(-3) + 5(-2) = -6 + 15 - 10 = -1.$$
Since $\det(A) = -1 \neq 0$, the matrix $A$ is invertible.

## Rubric Notes

Official answer key: Invertible.
