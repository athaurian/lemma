---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q223"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q223.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^{T})$.

$$A = \begin{bmatrix} -6 & 1 \\ 2 & -2 \end{bmatrix}$$

## Hint

Use the formula $\det\begin{bmatrix} p & q \\ r & s \end{bmatrix} = ps - qr$ on both $A$ and $A^{T}$.

## Solution

$$\det(A) = (-6)(-2) - (1)(2) = 12 - 2 = 10.$$

The transpose is $A^{T} = \begin{bmatrix} -6 & 2 \\ 1 & -2 \end{bmatrix}$, so

$$\det(A^{T}) = (-6)(-2) - (2)(1) = 12 - 2 = 10.$$

Thus $\det(A) = \det(A^{T}) = 10$.
