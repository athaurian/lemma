---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 17
question_label: "17"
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

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

17. $A = \begin{bmatrix} 1 & 2 & 4 \\ 3 & 1 & 6 \\ k & 3 & 2 \end{bmatrix}$

## Hint

Expand $\det(A)$ along the first row. The result is linear in $k$, so the matrix is invertible for every $k$ except the single value that makes the determinant zero.

## Solution

Expanding along the first row,
$$\det(A) = 1\begin{vmatrix} 1 & 6 \\ 3 & 2 \end{vmatrix} - 2\begin{vmatrix} 3 & 6 \\ k & 2 \end{vmatrix} + 4\begin{vmatrix} 3 & 1 \\ k & 3 \end{vmatrix} = (2 - 18) - 2(6 - 6k) + 4(9 - k).$$
Simplifying,
$$\det(A) = -16 - 12 + 12k + 36 - 4k = 8k + 8 = 8(k + 1).$$
The matrix is invertible exactly when $\det(A) \neq 0$, that is, when $k + 1 \neq 0$. Therefore $A$ is invertible for
$$k \neq -1.$$

## Rubric Notes

Official answer key: $k \neq -1$
