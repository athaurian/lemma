---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q225"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q225.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^{T})$.

$$A = \begin{bmatrix} 0 & 2 & -3 \\ 4 & 2 & -1 \\ -1 & 1 & 5 \end{bmatrix}$$

## Hint

Expand along the first row of $A$, which starts with a zero, then do the same for $A^{T}$.

## Solution

Expanding along the first row of $A$,

$$\det(A) = 0\begin{vmatrix} 2 & -1 \\ 1 & 5 \end{vmatrix} - 2\begin{vmatrix} 4 & -1 \\ -1 & 5 \end{vmatrix} + (-3)\begin{vmatrix} 4 & 2 \\ -1 & 1 \end{vmatrix}$$

$$= 0 - 2(20 - 1) - 3(4 + 2) = -38 - 18 = -56.$$

The transpose is

$$A^{T} = \begin{bmatrix} 0 & 4 & -1 \\ 2 & 2 & 1 \\ -3 & -1 & 5 \end{bmatrix},$$

and expanding along its first row gives

$$\det(A^{T}) = 0\begin{vmatrix} 2 & 1 \\ -1 & 5 \end{vmatrix} - 4\begin{vmatrix} 2 & 1 \\ -3 & 5 \end{vmatrix} + (-1)\begin{vmatrix} 2 & 2 \\ -3 & -1 \end{vmatrix}$$

$$= 0 - 4(10 + 3) - 1(-2 + 6) = -52 - 4 = -56.$$

Hence $\det(A) = \det(A^{T}) = -56$.
