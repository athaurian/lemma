---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 78
question_label: "7.1 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

29. The result in Exercise 27(a) has an analog for $3 \times 3$ orthogonal matrices. It can be proved that multiplication by a $3 \times 3$ orthogonal matrix $A$ is a rotation about some line through the origin of $\mathbb{R}^3$ if $\det(A) = 1$ and is a reflection about some coordinate plane followed by a rotation about some line through the origin if $\det(A) = -1$. Use the first of these facts and Theorem 7.1.2 to prove that any composition of rotations about lines through the origin in $\mathbb{R}^3$ can be accomplished by a single rotation about an appropriate line through the origin.

## Hint

Write each rotation as multiplication by a $3 \times 3$ orthogonal matrix with determinant $1$, then apply Theorem 7.1.2 to the product. The determinant of the product is the product of the determinants.

## Solution

Each rotation about a line through the origin in $\mathbb{R}^3$ is multiplication by a $3 \times 3$ orthogonal matrix with determinant $1$. Let $A_1, \ldots, A_k$ be the matrices of the rotations in a composition, and let
$$A = A_k \cdots A_1$$
be the matrix of the composition.

By repeated use of Theorem 7.1.2(c), a product of orthogonal matrices is orthogonal, so $A$ is orthogonal. Also
$$\det(A) = \det(A_k)\cdots\det(A_1) = 1.$$
By the stated fact, multiplication by $A$ is a rotation about some line through the origin. Since $A$ represents the composition, the whole composition is a single rotation about that line.
