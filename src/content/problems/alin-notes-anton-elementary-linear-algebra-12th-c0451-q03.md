---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 3
question_label: "7.5 Exercise 3"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 456 / book p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, substitute numbers for the $\times$'s so that $A$ is Hermitian.
$$A = \begin{bmatrix} 1 & i & 2-3i \\ \times & -3 & 1 \\ \times & \times & 2 \end{bmatrix}$$

## Hint

A matrix is Hermitian when $A^{*} = A$, so each entry below the diagonal must be the conjugate of its mirror entry above the diagonal.

## Solution

Hermitian symmetry requires $a_{ji} = \overline{a_{ij}}$, so
$$a_{21} = \overline{i} = -i, \qquad a_{31} = \overline{2-3i} = 2+3i, \qquad a_{32} = \overline{1} = 1.$$
Hence
$$A = \begin{bmatrix} 1 & i & 2-3i \\ -i & -3 & 1 \\ 2+3i & 1 & 2 \end{bmatrix},$$
whose diagonal entries are all real, so it is Hermitian.
