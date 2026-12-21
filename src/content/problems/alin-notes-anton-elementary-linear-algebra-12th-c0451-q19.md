---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 19
question_label: "7.5 Exercise 19"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, substitute numbers for the $\times$'s so that $A$ is skew-Hermitian.
$$A = \begin{bmatrix} 0 & i & 2-3i \\ \times & 0 & 1 \\ \times & \times & 4i \end{bmatrix}$$

## Hint

Skew-Hermitian means $A^{*} = -A$, so $a_{ji} = -\overline{a_{ij}}$ and every diagonal entry is zero or pure imaginary.

## Solution

Skew-Hermitian symmetry requires $a_{ji} = -\overline{a_{ij}}$, so
$$a_{21} = -\overline{i} = i, \qquad a_{31} = -\overline{2-3i} = -2-3i, \qquad a_{32} = -\overline{1} = -1.$$
Hence
$$A = \begin{bmatrix} 0 & i & 2-3i \\ i & 0 & 1 \\ -2-3i & -1 & 4i \end{bmatrix},$$
whose diagonal entries $0, 0, 4i$ are pure imaginary, so $A^{*} = -A$.
