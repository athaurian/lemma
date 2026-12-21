---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 6
question_label: "7.5 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that $A$ is not Hermitian for any choice of the $\times$'s.

a. $A = \begin{bmatrix} 1 & 1+i & \times \\ 1+i & 7 & \times \\ 6-2i & \times & 0 \end{bmatrix}$

b. $A = \begin{bmatrix} 1 & \times & 3+5i \\ \times & 3 & 1-i \\ 3-5i & \times & 2+i \end{bmatrix}$

## Hint

Check the mirrored pairs outside the $\times$ positions and the diagonal entries.

## Solution

**a.** Hermitian symmetry would require $a_{21} = \overline{a_{12}}$. But $a_{12} = 1+i$ and $a_{21} = 1+i$, whereas $\overline{1+i} = 1-i$. Since $1+i \neq 1-i$, no choice of the $\times$'s makes $A$ Hermitian.

**b.** The diagonal entry $a_{33} = 2+i$ is not real. Every diagonal entry of a Hermitian matrix must be real, and no $\times$ sits at that position, so $A$ cannot be Hermitian for any choice of the $\times$'s.
