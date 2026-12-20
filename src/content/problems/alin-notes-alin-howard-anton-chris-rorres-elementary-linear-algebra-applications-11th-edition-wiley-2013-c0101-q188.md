---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
difficulty: 2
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
$$A = \begin{bmatrix} 2 & -3 & 5 \\ 0 & 1 & -3 \\ 0 & 0 & 2 \end{bmatrix}$$

## Hint

The determinant of a triangular matrix is the product of its diagonal entries. If it is nonzero, use $A^{-1} = \operatorname{adj}(A)/\det(A)$ with the adjoint taken from the cofactor matrix.

## Solution

$A$ is upper triangular, so
$$\det(A) = 2 \cdot 1 \cdot 2 = 4 \neq 0.$$
Therefore $A$ is invertible. The nine cofactors are
$$C_{11} = \begin{vmatrix} 1 & -3 \\ 0 & 2 \end{vmatrix} = 2, \quad C_{12} = -\begin{vmatrix} 0 & -3 \\ 0 & 2 \end{vmatrix} = 0, \quad C_{13} = \begin{vmatrix} 0 & 1 \\ 0 & 0 \end{vmatrix} = 0,$$
$$C_{21} = -\begin{vmatrix} -3 & 5 \\ 0 & 2 \end{vmatrix} = 6, \quad C_{22} = \begin{vmatrix} 2 & 5 \\ 0 & 2 \end{vmatrix} = 4, \quad C_{23} = -\begin{vmatrix} 2 & -3 \\ 0 & 0 \end{vmatrix} = 0,$$
$$C_{31} = \begin{vmatrix} -3 & 5 \\ 1 & -3 \end{vmatrix} = 4, \quad C_{32} = -\begin{vmatrix} 2 & 5 \\ 0 & -3 \end{vmatrix} = 6, \quad C_{33} = \begin{vmatrix} 2 & -3 \\ 0 & 1 \end{vmatrix} = 2.$$
The cofactor matrix and the adjoint are
$$C = \begin{bmatrix} 2 & 0 & 0 \\ 6 & 4 & 0 \\ 4 & 6 & 2 \end{bmatrix}, \qquad \operatorname{adj}(A) = C^{T} = \begin{bmatrix} 2 & 6 & 4 \\ 0 & 4 & 6 \\ 0 & 0 & 2 \end{bmatrix},$$
so
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \frac{1}{4}\begin{bmatrix} 2 & 6 & 4 \\ 0 & 4 & 6 \\ 0 & 0 & 2 \end{bmatrix} = \begin{bmatrix} 1/2 & 3/2 & 1 \\ 0 & 1 & 3/2 \\ 0 & 0 & 1/2 \end{bmatrix}.$$

## Rubric Notes

Official answer key (p. 748): Invertible. $A^{-1} = \begin{bmatrix} 1/2 & 3/2 & 1 \\ 0 & 1 & 3/2 \\ 0 & 0 & 1/2 \end{bmatrix}$.
