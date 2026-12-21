---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q224"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q224.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^{T})$.

$$A = \begin{bmatrix} 1 & 2 & 4 \\ 2 & -1 & 3 \\ 5 & -3 & 6 \end{bmatrix}$$

## Hint

Expand along the first row of $A$, then repeat the expansion for $A^{T}$ and compare the two values.

## Solution

Expanding along the first row of $A$,

$$\det(A) = 1\begin{vmatrix} -1 & 3 \\ -3 & 6 \end{vmatrix} - 2\begin{vmatrix} 2 & 3 \\ 5 & 6 \end{vmatrix} + 4\begin{vmatrix} 2 & -1 \\ 5 & -3 \end{vmatrix}$$

$$= 1(-6 + 9) - 2(12 - 15) + 4(-6 + 5) = 3 + 6 - 4 = 5.$$

The transpose is

$$A^{T} = \begin{bmatrix} 1 & 2 & 5 \\ 2 & -1 & -3 \\ 4 & 3 & 6 \end{bmatrix},$$

and expanding along its first row gives

$$\det(A^{T}) = 1\begin{vmatrix} -1 & -3 \\ 3 & 6 \end{vmatrix} - 2\begin{vmatrix} 2 & -3 \\ 4 & 6 \end{vmatrix} + 5\begin{vmatrix} 2 & -1 \\ 4 & 3 \end{vmatrix}$$

$$= 1(-6 + 9) - 2(12 + 12) + 5(6 + 4) = 3 - 48 + 50 = 5.$$

Hence $\det(A) = \det(A^{T}) = 5$.
