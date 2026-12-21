---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 14
question_label: "7.5 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 3 & -i \\ i & 3 \end{bmatrix}$$

## Hint

The eigenvalues are the roots of $(\lambda-3)^{2} - 1 = 0$. Normalize the eigenvectors to build $P$.

## Solution

$$\det(\lambda I - A) = (\lambda-3)^{2} - (-i)(i) = (\lambda-3)^{2} - 1 = (\lambda-2)(\lambda-4),$$
so the eigenvalues are $\lambda = 2$ and $\lambda = 4$.

For $\lambda = 2$: $x - iy = 0$, so $(x,y) = (i,1)$ with norm $\sqrt2$.
For $\lambda = 4$: $-x - iy = 0$, so $(x,y) = (-i,1)$ with norm $\sqrt2$.

Thus
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} i & -i \\ 1 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix}.$$
