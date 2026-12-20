---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q189.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files: []
has_diagram: false
---
## Problem

In Exercises 19–23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.
$$A = \begin{bmatrix} 2 & 0 & 0 \\ 8 & 1 & 0 \\ -5 & 3 & 6 \end{bmatrix}$$

## Hint

The matrix is lower triangular, so its determinant is the product of the diagonal entries. If that product is nonzero, use $A^{-1} = \operatorname{adj}(A)/\det(A)$ with the adjoint taken from the cofactor matrix.

## Solution

$A$ is lower triangular, so
$$\det(A) = 2 \cdot 1 \cdot 6 = 12 \neq 0,$$
and $A$ is invertible. Expanding the nine $2 \times 2$ minors with their signs gives
$$C_{11} = \begin{vmatrix} 1 & 0 \\ 3 & 6 \end{vmatrix} = 6, \quad C_{12} = -\begin{vmatrix} 8 & 0 \\ -5 & 6 \end{vmatrix} = -48, \quad C_{13} = \begin{vmatrix} 8 & 1 \\ -5 & 3 \end{vmatrix} = 29,$$
$$C_{21} = -\begin{vmatrix} 0 & 0 \\ 3 & 6 \end{vmatrix} = 0, \quad C_{22} = \begin{vmatrix} 2 & 0 \\ -5 & 6 \end{vmatrix} = 12, \quad C_{23} = -\begin{vmatrix} 2 & 0 \\ -5 & 3 \end{vmatrix} = -6,$$
$$C_{31} = \begin{vmatrix} 0 & 0 \\ 1 & 0 \end{vmatrix} = 0, \quad C_{32} = -\begin{vmatrix} 2 & 0 \\ 8 & 0 \end{vmatrix} = 0, \quad C_{33} = \begin{vmatrix} 2 & 0 \\ 8 & 1 \end{vmatrix} = 2.$$
Hence
$$\operatorname{adj}(A) = \begin{bmatrix} 6 & 0 & 0 \\ -48 & 12 & 0 \\ 29 & -6 & 2 \end{bmatrix}, \qquad A^{-1} = \frac{1}{12}\operatorname{adj}(A) = \begin{bmatrix} 1/2 & 0 & 0 \\ -4 & 1 & 0 \\ 29/12 & -1/2 & 1/6 \end{bmatrix}.$$
The product $A A^{-1} = I$ confirms the result.
