---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q252"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q252.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

It can be proved that if a square matrix $M$ is partitioned into block triangular form as

$$M = \begin{bmatrix} A & 0 \\ C & B \end{bmatrix} \quad \text{or} \quad M = \begin{bmatrix} A & C \\ 0 & B \end{bmatrix}$$

in which $A$ and $B$ are square, then $\det(M) = \det(A)\det(B)$. Use this result to compute the determinants of the matrices in Exercises 31 and 32.

$$M = \begin{bmatrix} 1 & 2 & 0 & 8 & 6 & -9 \\ 2 & 5 & 0 & 4 & 7 & 5 \\ -1 & 3 & 2 & 6 & 9 & -2 \\ 0 & 0 & 0 & 3 & 0 & 0 \\ 0 & 0 & 0 & 2 & 1 & 0 \\ 0 & 0 & 0 & -3 & 8 & -4 \end{bmatrix}.$$

## Hint

Split $M$ after the third row and column into a $3 \times 3$ block $A$, a $3 \times 3$ block $B$, and the remaining block $C$.

## Solution

Partition $M$ after the third row and column:

$$M = \begin{bmatrix} A & C \\ 0 & B \end{bmatrix}, \quad A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 5 & 0 \\ -1 & 3 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & 0 & 0 \\ 2 & 1 & 0 \\ -3 & 8 & -4 \end{bmatrix}, \quad C = \begin{bmatrix} 8 & 6 & -9 \\ 4 & 7 & 5 \\ 6 & 9 & -2 \end{bmatrix}.$$

Expanding $\det(A)$ along its third column,

$$\det(A) = 2\begin{vmatrix} 1 & 2 \\ 2 & 5 \end{vmatrix} = 2(5 - 4) = 2.$$

The block $B$ is lower triangular, so $\det(B) = (3)(1)(-4) = -12$. Therefore

$$\det(M) = \det(A)\det(B) = 2(-12) = -24.$$
