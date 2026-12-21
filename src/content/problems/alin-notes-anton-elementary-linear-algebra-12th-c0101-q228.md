---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q228"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q228.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find the determinant of the given elementary matrix by inspection.

$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

## Hint

The matrix is the identity with two rows exchanged.

## Solution

The matrix is obtained from the $4 \times 4$ identity by interchanging rows 2 and 3. Interchanging two rows multiplies the determinant by $-1$, so

$$\det = -\det(I_{4}) = -1.$$

As a cross-check, expanding along the first row leaves $\begin{vmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{vmatrix}$, and a further expansion along the last row gives $(1)\begin{vmatrix} 0 & 1 \\ 1 & 0 \end{vmatrix} = -1$.
