---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q227"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q227.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, find the determinant of the given elementary matrix by inspection.

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -5 & 0 & 1 \end{bmatrix}$$

## Hint

Compare the matrix with the identity and identify the elementary row operation that produces it.

## Solution

The matrix is obtained from the $3 \times 3$ identity by adding $-5$ times row 1 to row 3. Adding a multiple of one row to another does not change the determinant, so

$$\det = \det(I_{3}) = 1.$$

Equivalently, the matrix is lower triangular with diagonal entries $1, 1, 1$, so its determinant is $(1)(1)(1) = 1$.
