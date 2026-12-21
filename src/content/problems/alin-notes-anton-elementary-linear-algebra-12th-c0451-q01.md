---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 1
question_label: "7.5 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 456 / book p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find $A^{*}$.
$$A = \begin{bmatrix} 2i & 1-i \\ 4 & 3+i \\ 5+i & 0 \end{bmatrix}$$

## Hint

Transpose $A$ and take the complex conjugate of every entry.

## Solution

The conjugate transpose is obtained by transposing and conjugating:
$$A^{*} = \overline{A}^{T} = \begin{bmatrix} -2i & 4 & 5-i \\ 1+i & 3-i & 0 \end{bmatrix}.$$
For example, the $(1,2)$ entry of $A$ is $1-i$, so the $(2,1)$ entry of $A^{*}$ is $\overline{1-i} = 1+i$.
