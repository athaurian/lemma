---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 15
question_label: "7.5 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 6 & 2+2i \\ 2-2i & 4 \end{bmatrix}$$

## Hint

First compute the two eigenvalues from the characteristic polynomial, then normalize one eigenvector per eigenspace.

## Solution

$$\det(\lambda I - A) = (6-\lambda)(4-\lambda) - |2+2i|^{2} = \lambda^{2} - 10\lambda + 16 = (\lambda-2)(\lambda-8),$$
so the eigenvalues are $\lambda = 2$ and $\lambda = 8$.

For $\lambda = 2$: $4x + (2+2i)y = 0$, so $(x,y) = (-1-i, 2)$, with norm $\sqrt{6}$.
For $\lambda = 8$: $-2x + (2+2i)y = 0$, so $(x,y) = (1+i, 1)$, with norm $\sqrt{3}$.

Thus
$$P = \begin{bmatrix} \frac{-1-i}{\sqrt{6}} & \frac{1+i}{\sqrt{3}} \\[2pt] \frac{2}{\sqrt{6}} & \frac{1}{\sqrt{3}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & 8 \end{bmatrix}.$$
