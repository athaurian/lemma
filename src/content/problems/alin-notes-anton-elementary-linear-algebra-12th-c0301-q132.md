---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 132
question_label: "5.2 Exercise 26"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Is it possible for an $n \times n$ matrix to be similar to itself? Justify your answer.
b. What can you say about an $n \times n$ matrix that is similar to $0_{n \times n}$? Justify your answer.
c. Is it possible for a nonsingular matrix to be similar to a singular matrix? Justify your answer.

## Hint

Use the defining relation $B = P^{-1}AP$ and the fact that similarity preserves the determinant.

## Solution

a. Yes. Every matrix is similar to itself: taking $P = I_n$ gives

$$I_n^{-1} A I_n = A.$$

So similarity is reflexive.

b. Such a matrix must be the zero matrix. If $A$ is similar to $0_{n \times n}$, then

$$A = P^{-1}0_{n \times n}P = 0_{n \times n}$$

for some invertible $P$. Conversely, $0_{n \times n}$ is similar to itself.

c. No. Similar matrices have equal determinants: if $B = P^{-1}AP$, then

$$\det(B) = \det(P^{-1})\det(A)\det(P) = \det(A).$$

A nonsingular matrix has nonzero determinant, while a singular matrix has determinant zero, so they cannot be similar.
