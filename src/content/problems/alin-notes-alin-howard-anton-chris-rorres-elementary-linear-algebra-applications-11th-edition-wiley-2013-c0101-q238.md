---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q238"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 17
question_label: "17"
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

**17.** The matrix in Exercise 1.

## Hint

For a $2 \times 2$ matrix the adjoint is obtained by interchanging the diagonal entries and changing the signs of the off-diagonal entries.

## Solution

The matrix is $A = \begin{bmatrix} -4 & 2 \\ 3 & 3 \end{bmatrix}$, with

$$\det(A) = (-4)(3) - (2)(3) = -18.$$

The cofactor matrix is

$$C = \begin{bmatrix} 3 & -3 \\ -2 & -4 \end{bmatrix},$$

so the adjoint is

$$\text{adj}(A) = C^T = \begin{bmatrix} 3 & -2 \\ -3 & -4 \end{bmatrix}.$$

Since $\det(A) \neq 0$,

$$A^{-1} = \frac{1}{\det(A)}\text{adj}(A) = -\frac{1}{18}\begin{bmatrix} 3 & -2 \\ -3 & -4 \end{bmatrix} = \begin{bmatrix} -\tfrac{1}{6} & \tfrac{1}{9} \\ \tfrac{1}{6} & \tfrac{2}{9} \end{bmatrix}.$$

## Rubric Notes

Official answer key:

$$\begin{bmatrix} -\tfrac{1}{6} & \tfrac{1}{9} \\ \tfrac{1}{6} & \tfrac{2}{9} \end{bmatrix}$$
