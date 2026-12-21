---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 112
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 223)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the set equipped with the given operations is a vector space. For those that are not vector spaces identify the vector space axioms that fail.

The set of all $2 \times 2$ invertible matrices with the standard matrix addition and scalar multiplication.

## Hint

Check closure under addition, and look for a zero vector in the set.

## Solution

It is not a vector space. It is not closed under addition: $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ and $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ are both invertible, but their sum $\begin{bmatrix} 0 & 0 \\ 0 & 2 \end{bmatrix}$ is not. The zero matrix is not invertible, so Axiom 4 also fails.

## Rubric Notes

No official answer is printed for this exercise in the answer section consulted.
