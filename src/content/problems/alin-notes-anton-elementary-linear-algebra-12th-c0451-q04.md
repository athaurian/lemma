---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 4
question_label: "7.5 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 456 / book p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, substitute numbers for the $\times$'s so that $A$ is Hermitian.
$$A = \begin{bmatrix} 2 & 0 & 3+5i \\ \times & -4 & -i \\ \times & \times & 6 \end{bmatrix}$$

## Hint

Each entry below the diagonal must be the complex conjugate of the mirrored entry above the diagonal.

## Solution

Hermitian symmetry requires $a_{ji} = \overline{a_{ij}}$, so
$$a_{21} = \overline{0} = 0, \qquad a_{31} = \overline{3+5i} = 3-5i, \qquad a_{32} = \overline{-i} = i.$$
Hence
$$A = \begin{bmatrix} 2 & 0 & 3+5i \\ 0 & -4 & -i \\ 3-5i & i & 6 \end{bmatrix},$$
whose diagonal entries are real, so it is Hermitian.
