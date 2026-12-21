---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q204.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

In the text we defined a matrix $A$ to be symmetric if $A^T=A$. Analogously, a matrix $A$ is said to be skew-symmetric if $A^T=-A$. Exercises 41–45 are concerned with matrices of this type.

41. Fill in the missing entries (marked with $\times$) so the matrix $A$ is skew-symmetric.

(a) $A=\begin{bmatrix}\times&\times&4\\0&\times&\times\\\times&-1&\times\end{bmatrix}$ (b) $A=\begin{bmatrix}\times&0&\times\\\times&\times&-4\\8&\times&\times\end{bmatrix}$

## Hint

A skew-symmetric matrix has zeros on the diagonal, and each entry below the diagonal is the negative of the entry mirrored above it, $a_{ji}=-a_{ij}$.

## Solution

(a) The diagonal entries are $0$. Since $a_{13}=4$ we need $a_{31}=-4$. Since $a_{32}=-1$ we need $a_{23}=1$. Since $a_{21}=0$ we need $a_{12}=0$. Hence

$$A=\begin{bmatrix}0&0&4\\0&0&1\\-4&-1&0\end{bmatrix}$$

(b) The diagonal entries are $0$. Since $a_{12}=0$ we need $a_{21}=0$. Since $a_{23}=-4$ we need $a_{32}=4$. Since $a_{31}=8$ we need $a_{13}=-8$. Hence

$$A=\begin{bmatrix}0&0&-8\\0&0&-4\\8&4&0\end{bmatrix}$$
