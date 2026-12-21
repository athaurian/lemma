---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 5
question_label: "7.5 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 456 / book p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that $A$ is not Hermitian for any choice of the $\times$'s.

a. $A = \begin{bmatrix} 1 & i & 2-3i \\ -i & -3 & \times \\ 2-3i & \times & \times \end{bmatrix}$

b. $A = \begin{bmatrix} \times & \times & 3+5i \\ 0 & i & -i \\ 3-5i & i & \times \end{bmatrix}$

## Hint

Look for a pair of mirrored entries that are not conjugates, or a diagonal entry that is not real, and note that the $\times$'s cannot change those positions.

## Solution

**a.** Hermitian symmetry would require $a_{31} = \overline{a_{13}}$. But $a_{13} = 2-3i$ and $a_{31} = 2-3i$, whereas $\overline{2-3i} = 2+3i$. Since $2-3i \neq 2+3i$, no choice of the $\times$'s can make $A$ Hermitian.

**b.** The diagonal entry $a_{22} = i$ is not a real number. Every diagonal entry of a Hermitian matrix is real (it equals its own conjugate), and the $\times$'s are not on the diagonal, so $A$ cannot be Hermitian for any choice of them.
