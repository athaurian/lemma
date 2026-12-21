---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q194.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–32, evaluate the determinant of the given matrix by inspection.

$$\begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{bmatrix}$$

## Hint

The matrix is diagonal, in fact it is $2I_3$.

## Solution

A diagonal matrix has determinant equal to the product of its diagonal entries:

$$\det = 2 \cdot 2 \cdot 2 = 8.$$

Consistently, $\det(2I_3) = 2^{3} \det(I_3) = 8$.
