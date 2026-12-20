---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q242"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

**21.** The matrix in Exercise 5.

## Hint

Expand along the first row for the determinant, then collect all nine cofactors.

## Solution

The matrix is

$$A = \begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}.$$

Expanding along the first row,

$$\det(A) = 3(2 - 4) - 0 + (-1)(4 - 0) = -6 - 4 = -10.$$

The nine cofactors are

$$C_{11} = -2, \quad C_{12} = -2, \quad C_{13} = 4,$$
$$C_{21} = -4, \quad C_{22} = 6, \quad C_{23} = -12,$$
$$C_{31} = 1, \quad C_{32} = -4, \quad C_{33} = 3.$$

For example, $C_{12} = -\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = -2$.

So

$$\text{adj}(A) = C^T = \begin{bmatrix} -2 & -4 & 1 \\ -2 & 6 & -4 \\ 4 & -12 & 3 \end{bmatrix},$$

and

$$A^{-1} = \frac{1}{-10}\begin{bmatrix} -2 & -4 & 1 \\ -2 & 6 & -4 \\ 4 & -12 & 3 \end{bmatrix} = \begin{bmatrix} \tfrac{1}{5} & \tfrac{2}{5} & -\tfrac{1}{10} \\ \tfrac{1}{5} & -\tfrac{3}{5} & \tfrac{2}{5} \\ -\tfrac{2}{5} & \tfrac{6}{5} & -\tfrac{3}{10} \end{bmatrix}.$$

## Rubric Notes

Official answer key:

$$\begin{bmatrix} \tfrac{1}{5} & \tfrac{2}{5} & -\tfrac{1}{10} \\ \tfrac{1}{5} & -\tfrac{3}{5} & \tfrac{2}{5} \\ -\tfrac{2}{5} & \tfrac{6}{5} & -\tfrac{3}{10} \end{bmatrix}$$
