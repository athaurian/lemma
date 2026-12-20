---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q244"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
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

**23.** The matrix in Exercise 7.

## Hint

The adjoint method costs sixteen cofactors here, so collect them into a cofactor matrix before transposing.

## Solution

The matrix is

$$A = \begin{bmatrix} 3 & 6 & 0 & 1 \\ -2 & 3 & 1 & 4 \\ 1 & 0 & -1 & 1 \\ -9 & 2 & -2 & 2 \end{bmatrix}, \qquad \det(A) = 329,$$

as computed in Exercise 7.

The sixteen cofactors $C_{ij} = (-1)^{i+j}M_{ij}$ form the cofactor matrix

$$C = \begin{bmatrix} 10 & 55 & -21 & -31 \\ -2 & -11 & 70 & 72 \\ 52 & -43 & -175 & 102 \\ -27 & 16 & -42 & -15 \end{bmatrix}.$$

For example,

$$C_{11} = \begin{vmatrix} 3 & 1 & 4 \\ 0 & -1 & 1 \\ 2 & -2 & 2 \end{vmatrix} = 10, \qquad C_{13} = \begin{vmatrix} -2 & 3 & 4 \\ 1 & 0 & 1 \\ -9 & 2 & 2 \end{vmatrix} = -21.$$

The adjoint is the transpose,

$$\text{adj}(A) = C^T = \begin{bmatrix} 10 & -2 & 52 & -27 \\ 55 & -11 & -43 & 16 \\ -21 & 70 & -175 & -42 \\ -31 & 72 & 102 & -15 \end{bmatrix},$$

so

$$A^{-1} = \frac{1}{329}\text{adj}(A) = \begin{bmatrix} \tfrac{10}{329} & -\tfrac{2}{329} & \tfrac{52}{329} & -\tfrac{27}{329} \\[2pt] \tfrac{55}{329} & -\tfrac{11}{329} & -\tfrac{43}{329} & \tfrac{16}{329} \\[2pt] -\tfrac{3}{47} & \tfrac{10}{47} & -\tfrac{25}{47} & -\tfrac{6}{47} \\[2pt] -\tfrac{31}{329} & \tfrac{72}{329} & \tfrac{102}{329} & -\tfrac{15}{329} \end{bmatrix}.$$

The third row simplifies because every entry of the third row of the adjoint is a multiple of $7$, and $329 = 7 \cdot 47$.

## Rubric Notes

Official answer key:

$$\begin{bmatrix} \tfrac{10}{329} & -\tfrac{2}{329} & \tfrac{52}{329} & -\tfrac{27}{329} \\[2pt] \tfrac{55}{329} & -\tfrac{11}{329} & -\tfrac{43}{329} & \tfrac{16}{329} \\[2pt] -\tfrac{3}{47} & \tfrac{10}{47} & -\tfrac{25}{47} & -\tfrac{6}{47} \\[2pt] -\tfrac{31}{329} & \tfrac{72}{329} & \tfrac{102}{329} & -\tfrac{15}{329} \end{bmatrix}$$
