---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 42
question_label: "T2"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

T2. We know from Exercise 39 that if $A$ is a square matrix then $\det(A^{T}A) = \det(AA^{T})$. By experimenting, make a conjecture as to whether this is true if $A$ is not square.

## Hint

Try a $3 \times 2$ matrix. One of $A^{T}A$ and $AA^{T}$ is $3 \times 3$ and the other is $2 \times 2$.

## Solution

The identity fails in general. For

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}, \qquad A^{T}A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad \det(A^{T}A) = 3,$$

while

$$AA^{T} = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 2 \end{bmatrix}, \quad \det(AA^{T}) = 0.$$

Conjecture: if $A$ is $m \times n$ with $m \neq n$, the two determinants are equal only when both are zero. Indeed, $\operatorname{rank}(A) \leq \min(m, n)$, so the larger of $A^{T}A$ and $AA^{T}$ is singular and has determinant zero. The smaller product is invertible exactly when $A$ has full column (or row) rank.
