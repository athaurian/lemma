---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q251"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q251.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, show that $\det(A) = 0$ without directly evaluating the determinant.

$$A = \begin{bmatrix} -4 & 1 & 1 & 1 & 1 \\ 1 & -4 & 1 & 1 & 1 \\ 1 & 1 & -4 & 1 & 1 \\ 1 & 1 & 1 & -4 & 1 \\ 1 & 1 & 1 & 1 & -4 \end{bmatrix}$$

## Hint

Look at the sum of the entries in any row, or add all the columns to the first one.

## Solution

Every row of $A$ contains one entry equal to $-4$ and four entries equal to $1$, so each row sums to $-4 + 4 = 0$. Hence

$$A\begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}.$$

The nonzero vector $(1,1,1,1,1)^{T}$ lies in the null space of $A$, so $A$ is not invertible and

$$\det(A) = 0.$$

Equivalently, applying $C_{1} \leftarrow C_{1} + C_{2} + C_{3} + C_{4} + C_{5}$ produces a zero first column without changing the determinant, which again forces the determinant to be zero.
