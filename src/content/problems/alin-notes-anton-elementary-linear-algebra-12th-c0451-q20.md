---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 20
question_label: "7.5 Exercise 20"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, substitute numbers for the $\times$'s so that $A$ is skew-Hermitian.
$$A = \begin{bmatrix} 0 & 0 & 3-5i \\ \times & 0 & -i \\ \times & \times & 0 \end{bmatrix}$$

## Hint

Set each entry below the diagonal equal to minus the conjugate of its mirror entry.

## Solution

Require $a_{ji} = -\overline{a_{ij}}$:
$$a_{21} = -\overline{0} = 0, \qquad a_{31} = -\overline{3-5i} = -3-5i, \qquad a_{32} = -\overline{-i} = -i.$$
Hence
$$A = \begin{bmatrix} 0 & 0 & 3-5i \\ 0 & 0 & -i \\ -3-5i & -i & 0 \end{bmatrix},$$
whose diagonal is zero, so $A^{*} = -A$ and $A$ is skew-Hermitian.
