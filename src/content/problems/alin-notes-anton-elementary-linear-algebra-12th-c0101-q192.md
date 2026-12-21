---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q192.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} 4 & 0 & 0 & 1 & 0 \\ 3 & 3 & 3 & -1 & 0 \\ 1 & 2 & 4 & 2 & 3 \\ 9 & 4 & 6 & 2 & 3 \\ 2 & 2 & 4 & 2 & 3 \end{bmatrix}$$

## Hint

The first row has only two nonzero entries, so expand along it.

## Solution

Expanding along the first row $(4, 0, 0, 1, 0)$:

$$\det(A) = 4 \cdot (-1)^{1+1} M_{11} + 1 \cdot (-1)^{1+4} M_{14} = 4M_{11} - M_{14}.$$

Evaluate each $4 \times 4$ minor by expanding along its fourth column. For $M_{11}$ that column is $(0, 3, 3, 3)^{T}$:

$$\begin{aligned} M_{11} &= 3\begin{vmatrix} 3 & 3 & -1 \\ 4 & 6 & 2 \\ 2 & 4 & 2 \end{vmatrix} - 3\begin{vmatrix} 3 & 3 & -1 \\ 2 & 4 & 2 \\ 2 & 4 & 2 \end{vmatrix} + 3\begin{vmatrix} 3 & 3 & -1 \\ 2 & 4 & 2 \\ 4 & 6 & 2 \end{vmatrix} \\ &= 3(-4) - 3(0) + 3(4) = 0. \end{aligned}$$

For $M_{14}$ the fourth column is again $(0, 3, 3, 3)^{T}$:

$$\begin{aligned} M_{14} &= 3\begin{vmatrix} 3 & 3 & 3 \\ 4 & 6 & 2 \\ 2 & 4 & 2 \end{vmatrix} - 3\begin{vmatrix} 3 & 3 & 3 \\ 2 & 4 & 2 \\ 2 & 4 & 2 \end{vmatrix} + 3\begin{vmatrix} 3 & 3 & 3 \\ 2 & 4 & 2 \\ 4 & 6 & 2 \end{vmatrix} \\ &= 3(12) - 3(0) + 3(-12) = 0. \end{aligned}$$

Therefore $\det(A) = 4(0) - 0 = 0$.
