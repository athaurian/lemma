---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 109
question_label: "5.2 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 0 \\ \frac{1}{2} & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

## Hint

Similar matrices have the same characteristic polynomial, so they have the same eigenvalues with the same algebraic multiplicities.

## Solution

Similar matrices have identical characteristic polynomials.

For $A$, which is upper triangular, the eigenvalues are the diagonal entries, so

$$p_A(\lambda) = (1 - \lambda)^3,$$

and $1$ is an eigenvalue of algebraic multiplicity $3$.

For $B$, expanding along the third row (or using the block structure) gives

$$p_B(\lambda) = (1 - \lambda)\left((1 - \lambda)^2 - \tfrac{1}{2} \cdot 2\right) = (1 - \lambda)(\lambda^2 - 2\lambda) = -\lambda(\lambda - 1)(\lambda - 2).$$

So the eigenvalues of $B$ are $0$, $1$, and $2$.

The eigenvalue multisets $\{1,1,1\}$ and $\{0,1,2\}$ are different, so $A$ and $B$ are not similar.
