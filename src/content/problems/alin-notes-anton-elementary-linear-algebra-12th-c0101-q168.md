---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 138)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, find all the minors and cofactors of the matrix $A$.

$$A = \begin{bmatrix} 1 & 1 & 2 \\ 3 & 3 & 6 \\ 0 & 1 & 4 \end{bmatrix}$$

## Hint

The minor $M_{ij}$ is the determinant left after deleting row $i$ and column $j$, and the cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$.

## Solution

Each minor is a $2 \times 2$ determinant, and the cofactor signs follow the checkerboard pattern.

- $M_{11} = \begin{vmatrix} 3 & 6 \\ 1 & 4 \end{vmatrix} = 12 - 6 = 6$, so $C_{11} = 6$.
- $M_{12} = \begin{vmatrix} 3 & 6 \\ 0 & 4 \end{vmatrix} = 12 - 0 = 12$, so $C_{12} = -12$.
- $M_{13} = \begin{vmatrix} 3 & 3 \\ 0 & 1 \end{vmatrix} = 3 - 0 = 3$, so $C_{13} = 3$.
- $M_{21} = \begin{vmatrix} 1 & 2 \\ 1 & 4 \end{vmatrix} = 4 - 2 = 2$, so $C_{21} = -2$.
- $M_{22} = \begin{vmatrix} 1 & 2 \\ 0 & 4 \end{vmatrix} = 4 - 0 = 4$, so $C_{22} = 4$.
- $M_{23} = \begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1 - 0 = 1$, so $C_{23} = -1$.
- $M_{31} = \begin{vmatrix} 1 & 2 \\ 3 & 6 \end{vmatrix} = 6 - 6 = 0$, so $C_{31} = 0$.
- $M_{32} = \begin{vmatrix} 1 & 2 \\ 3 & 6 \end{vmatrix} = 6 - 6 = 0$, so $C_{32} = 0$.
- $M_{33} = \begin{vmatrix} 1 & 1 \\ 3 & 3 \end{vmatrix} = 3 - 3 = 0$, so $C_{33} = 0$.

As a check, the cofactor expansion along the first row gives $\det(A) = 1(6) + 1(-12) + 2(3) = 6 - 12 + 6 = 0$, consistent with the fact that the second row is twice the first.
