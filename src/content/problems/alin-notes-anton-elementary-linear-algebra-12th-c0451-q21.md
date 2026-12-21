---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 21
question_label: "7.5 Exercise 21"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q21.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–22, show that $A$ is not skew-Hermitian for any choice of the $\times$'s.

a. $A = \begin{bmatrix} 0 & i & 2-3i \\ -i & 0 & \times \\ 2+3i & \times & \times \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & \times & 3-5i \\ \times & 2i & -i \\ -3+5i & i & 3i \end{bmatrix}$

## Hint

Skew-Hermitian matrices require $a_{ji} = -\overline{a_{ij}}$ and diagonal entries that are zero or pure imaginary.

## Solution

**a.** Skew-Hermitian symmetry would require $a_{31} = -\overline{a_{13}}$. But $a_{13} = 2-3i$ and $a_{31} = 2+3i$, whereas $-\overline{2-3i} = -2-3i$. Since $2+3i \neq -2-3i$, no choice of the $\times$'s can make $A$ skew-Hermitian.

**b.** The diagonal entry $a_{11} = 1$ is not a pure imaginary number. Every diagonal entry of a skew-Hermitian matrix is zero or pure imaginary, and the $\times$'s are off the diagonal, so $A$ cannot be skew-Hermitian for any choice of them.
