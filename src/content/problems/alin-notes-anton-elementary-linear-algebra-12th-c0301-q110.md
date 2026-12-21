---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 110
question_label: "5.2 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

$$A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 0 & 2 \\ 3 & 0 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 1 & 0 \\ 2 & 2 & 0 \\ 0 & 1 & 1 \end{bmatrix}$$

## Hint

Similar matrices have the same rank, so compute the rank of each.

## Solution

In $A$ the second row is twice the first and the third row is three times the first, so

$$\operatorname{rank}(A) = 1.$$

In $B$ the second row is twice the first, so

$$\operatorname{rank}(B) = \operatorname{rank}\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix} = 2,$$

because the rows $(1,1,0)$ and $(0,1,1)$ are not scalar multiples of each other.

Similar matrices have the same rank, so $A$ and $B$ are not similar.
