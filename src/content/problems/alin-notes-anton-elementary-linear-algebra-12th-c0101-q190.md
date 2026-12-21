---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q190.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} k+1 & k-1 & 7 \\ 2 & k-3 & 4 \\ 5 & k+1 & k \end{bmatrix}$$

## Hint

Expand along the first row and keep the cofactors in terms of $k$.

## Solution

Expanding along the first row:

$$\begin{aligned} \det(A) &= (k+1)\begin{vmatrix} k-3 & 4 \\ k+1 & k \end{vmatrix} - (k-1)\begin{vmatrix} 2 & 4 \\ 5 & k \end{vmatrix} + 7\begin{vmatrix} 2 & k-3 \\ 5 & k+1 \end{vmatrix} \\ &= (k+1)\left((k-3)k - 4(k+1)\right) - (k-1)(2k - 20) + 7\left(2(k+1) - 5(k-3)\right) \\ &= (k+1)(k^{2} - 7k - 4) - (k-1)(2k - 20) + 7(17 - 3k) \\ &= (k^{3} - 6k^{2} - 11k - 4) - (2k^{2} - 22k + 20) + (119 - 21k) \\ &= k^{3} - 8k^{2} - 10k + 95. \end{aligned}$$
