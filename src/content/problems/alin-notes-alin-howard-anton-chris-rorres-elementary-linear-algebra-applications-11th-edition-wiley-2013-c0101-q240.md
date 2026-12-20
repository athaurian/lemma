---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q240"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 19
question_label: "19"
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

**19.** The matrix in Exercise 3.

## Hint

Compute all nine cofactors, transpose them into the adjoint, and divide by the determinant.

## Solution

The matrix is

$$A = \begin{bmatrix} -1 & 5 & 2 \\ 0 & 2 & -1 \\ -3 & 1 & 1 \end{bmatrix}.$$

Expanding along the first column,

$$\det(A) = (-1)(2 + 1) + (-3)(-5 - 4) = -3 + 27 = 24.$$

The nine cofactors $C_{ij} = (-1)^{i+j}M_{ij}$ are

$$C_{11} = 3, \quad C_{12} = 3, \quad C_{13} = 6,$$
$$C_{21} = -3, \quad C_{22} = 5, \quad C_{23} = -14,$$
$$C_{31} = -9, \quad C_{32} = -1, \quad C_{33} = -2.$$

For example, $C_{12} = -\begin{vmatrix} 0 & -1 \\ -3 & 1 \end{vmatrix} = -(0 - 3) = 3$.

So

$$\text{adj}(A) = C^T = \begin{bmatrix} 3 & -3 & -9 \\ 3 & 5 & -1 \\ 6 & -14 & -2 \end{bmatrix},$$

and

$$A^{-1} = \frac{1}{24}\begin{bmatrix} 3 & -3 & -9 \\ 3 & 5 & -1 \\ 6 & -14 & -2 \end{bmatrix} = \begin{bmatrix} \tfrac{1}{8} & -\tfrac{1}{8} & -\tfrac{3}{8} \\ \tfrac{1}{8} & \tfrac{5}{24} & -\tfrac{1}{24} \\ \tfrac{1}{4} & -\tfrac{7}{12} & -\tfrac{1}{12} \end{bmatrix}.$$

## Rubric Notes

Official answer key:

$$\begin{bmatrix} \tfrac{1}{8} & -\tfrac{1}{8} & -\tfrac{3}{8} \\ \tfrac{1}{8} & \tfrac{5}{24} & -\tfrac{1}{24} \\ \tfrac{1}{4} & -\tfrac{7}{12} & -\tfrac{1}{12} \end{bmatrix}$$
