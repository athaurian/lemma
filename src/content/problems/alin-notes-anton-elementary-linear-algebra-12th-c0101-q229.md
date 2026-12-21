---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q229"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q229.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find the determinant of the given elementary matrix by inspection.

$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & -\frac{1}{3} & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

## Hint

The matrix is diagonal, so multiply the diagonal entries.

## Solution

The matrix is obtained from the $4 \times 4$ identity by multiplying row 2 by $-\frac{1}{3}$, which multiplies the determinant by $-\frac{1}{3}$. It is diagonal, so its determinant is the product of the diagonal entries:

$$\det = (1)\left(-\frac{1}{3}\right)(1)(1) = -\frac{1}{3}.$$
