---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 13
question_label: "7.5 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 4 & 1-i \\ 1+i & 5 \end{bmatrix}$$

## Hint

Eigenvectors of a Hermitian matrix coming from different eigenvalues are orthogonal, so normalize each eigenvector and use them as the columns of $P$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda-4)(\lambda-5) - (1-i)(1+i) = \lambda^{2} - 9\lambda + 18 = (\lambda-3)(\lambda-6),$$
so the eigenvalues are $\lambda = 3$ and $\lambda = 6$.

For $\lambda = 3$: $x + (1-i)y = 0$, so $(x,y) = (-1+i, 1)$, with norm $\sqrt{3}$.
For $\lambda = 6$: $-2x + (1-i)y = 0$, so $(x,y) = (1, 1+i)$, with norm $\sqrt{3}$.

Thus
$$P = \frac{1}{\sqrt{3}}\begin{bmatrix} -1+i & 1 \\ 1 & 1+i \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 3 & 0 \\ 0 & 6 \end{bmatrix}.$$
