---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q187.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

20. $A = \begin{bmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{bmatrix}$

## Hint

Compute $\det(A)$ first. If it is nonzero, use $A^{-1} = \operatorname{adj}(A)/\det(A)$, where $\operatorname{adj}(A)$ is the transpose of the cofactor matrix.

## Solution

Expanding along the second column,
$$\det(A) = \begin{vmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{vmatrix} = 3\begin{vmatrix} 2 & 3 \\ -2 & -4 \end{vmatrix} = 3(-8 + 6) = -6 \neq 0,$$
so $A$ is invertible. Computing the nine $2 \times 2$ minors and applying the checkerboard signs gives the cofactor matrix
$$C = \begin{bmatrix} -12 & -4 & 6 \\ 0 & -2 & 0 \\ -9 & -4 & 6 \end{bmatrix}.$$
For example, $C_{11} = +\begin{vmatrix} 3 & 2 \\ 0 & -4 \end{vmatrix} = -12$ and $C_{21} = -\begin{vmatrix} 0 & 3 \\ 0 & -4 \end{vmatrix} = 0$. Transposing,
$$\operatorname{adj}(A) = C^{T} = \begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix},$$
and therefore
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = -\frac{1}{6}\begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix} = \begin{bmatrix} 2 & 0 & \frac{3}{2} \\ \frac{2}{3} & \frac{1}{3} & \frac{2}{3} \\ -1 & 0 & -1 \end{bmatrix}.$$
