---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 19
question_label: "19"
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

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

19. $A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}$

## Hint

Compute $\det(A)$ first. If it is nonzero, use $A^{-1} = \operatorname{adj}(A)/\det(A)$, where $\operatorname{adj}(A)$ is the transpose of the cofactor matrix.

## Solution

Expanding along the first row,
$$\det(A) = \begin{vmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{vmatrix} = 2(-3) - 5(-3) + 5(-2) = -6 + 15 - 10 = -1 \neq 0,$$
so $A$ is invertible. Computing the nine $2 \times 2$ minors and applying the checkerboard signs $+,-,+,-,+,-,+,-,+$ gives the cofactor matrix
$$C = \begin{bmatrix} -3 & 3 & -2 \\ 5 & -4 & 2 \\ 5 & -5 & 3 \end{bmatrix}.$$
For example, $C_{11} = +\begin{vmatrix} -1 & 0 \\ 4 & 3 \end{vmatrix} = -3$ and $C_{23} = -\begin{vmatrix} 2 & 5 \\ 2 & 4 \end{vmatrix} = 2$. Transposing,
$$\operatorname{adj}(A) = C^{T} = \begin{bmatrix} -3 & 5 & 5 \\ 3 & -4 & -5 \\ -2 & 2 & 3 \end{bmatrix},$$
and therefore
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = (-1)\begin{bmatrix} -3 & 5 & 5 \\ 3 & -4 & -5 \\ -2 & 2 & 3 \end{bmatrix} = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}.$$

## Rubric Notes

Official answer key: Invertible; $A^{-1} = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}$
