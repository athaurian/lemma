---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q243"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q243.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

**22.** The matrix in Exercise 6.

## Hint

The middle row contains a zero, which shortens both the determinant and two of the cofactors.

## Solution

The matrix is

$$A = \begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}.$$

Expanding along the second row,

$$\det(A) = -3\begin{vmatrix} 1 & 4 \\ -2 & 2 \end{vmatrix} - 2\begin{vmatrix} -5 & 1 \\ 1 & -2 \end{vmatrix} = -3(10) - 2(9) = -48.$$

The nine cofactors are

$$C_{11} = 4, \quad C_{12} = -4, \quad C_{13} = -6,$$
$$C_{21} = -10, \quad C_{22} = -14, \quad C_{23} = -9,$$
$$C_{31} = 2, \quad C_{32} = 22, \quad C_{33} = -3.$$

For example, $C_{31} = \begin{vmatrix} 1 & 4 \\ 0 & 2 \end{vmatrix} = 2$.

So

$$\text{adj}(A) = C^T = \begin{bmatrix} 4 & -10 & 2 \\ -4 & -14 & 22 \\ -6 & -9 & -3 \end{bmatrix},$$

and

$$A^{-1} = \frac{1}{-48}\begin{bmatrix} 4 & -10 & 2 \\ -4 & -14 & 22 \\ -6 & -9 & -3 \end{bmatrix} = \begin{bmatrix} -\tfrac{1}{12} & \tfrac{5}{24} & -\tfrac{1}{24} \\ \tfrac{1}{12} & \tfrac{7}{24} & -\tfrac{11}{24} \\ \tfrac{1}{8} & \tfrac{3}{16} & \tfrac{1}{16} \end{bmatrix}.$$
