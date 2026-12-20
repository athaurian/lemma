---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---
## Problem

In Exercises 19–23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.
$$A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 2 & 5 & 2 & 2 \\ 1 & 3 & 8 & 9 \\ 1 & 3 & 2 & 2 \end{bmatrix}$$

## Hint

First evaluate the determinant by row reduction. If it is nonzero, expand the sixteen signed $3 \times 3$ minors to form the cofactor matrix, transpose it, and divide by the determinant.

## Solution

Apply $R_2 \leftarrow R_2 - 2R_1$, $R_3 \leftarrow R_3 - R_1$ and $R_4 \leftarrow R_4 - R_1$:
$$\det(A) = \begin{vmatrix} 1 & 3 & 1 & 1 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & 7 & 8 \\ 0 & 0 & 1 & 1 \end{vmatrix} = 1 \cdot (-1) \cdot \begin{vmatrix} 7 & 8 \\ 1 & 1 \end{vmatrix} = (-1)(7 - 8) = 1 \neq 0,$$
so $A$ is invertible. For example,
$$C_{11} = \begin{vmatrix} 5 & 2 & 2 \\ 3 & 8 & 9 \\ 3 & 2 & 2 \end{vmatrix} = 5(16 - 18) - 2(6 - 27) + 2(6 - 24) = -4,$$
$$C_{21} = -\begin{vmatrix} 3 & 1 & 1 \\ 3 & 8 & 9 \\ 3 & 2 & 2 \end{vmatrix} = -\left[3(16 - 18) - 1(6 - 27) + 1(6 - 24)\right] = 3.$$
Expanding all sixteen minors the same way gives the cofactor matrix
$$C = \begin{bmatrix} -4 & 2 & -7 & 6 \\ 3 & -1 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ -1 & 0 & 8 & -7 \end{bmatrix}.$$
Therefore
$$A^{-1} = \frac{1}{\det(A)} C^{T} = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}.$$

## Rubric Notes

Official answer key (p. 748): Invertible. $A^{-1} = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}$.
