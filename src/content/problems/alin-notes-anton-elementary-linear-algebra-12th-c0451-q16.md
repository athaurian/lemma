---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 16
question_label: "7.5 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 0 & 3+i \\ 3-i & -3 \end{bmatrix}$$

## Hint

The characteristic polynomial is $\lambda^{2} + 3\lambda - 10$. Normalize the eigenvectors.

## Solution

$$\det(\lambda I - A) = \lambda(\lambda+3) - (3+i)(3-i) = \lambda^{2} + 3\lambda - 10 = (\lambda-2)(\lambda+5),$$
so the eigenvalues are $\lambda = 2$ and $\lambda = -5$.

For $\lambda = 2$: $-2x + (3+i)y = 0$, so $(x,y) = (3+i, 2)$, with norm $\sqrt{14}$.
For $\lambda = -5$: $5x + (3+i)y = 0$, so $(x,y) = (-3-i, 5)$, with norm $\sqrt{35}$.

Thus
$$P = \begin{bmatrix} \frac{3+i}{\sqrt{14}} & \frac{-3-i}{\sqrt{35}} \\[2pt] \frac{2}{\sqrt{14}} & \frac{5}{\sqrt{35}} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix}.$$
