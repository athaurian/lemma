---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 3
question_label: "9.4 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 599 / book p. A41, Answers to Exercises)"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the distinct singular values of $A$.

$$A = \begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$$

## Hint

Compute $A^T A$ and note that this matrix is a scalar multiple of the identity, so its eigenvalues are all equal.

## Solution

$$A^T A = \begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} = 5I.$$
The only eigenvalue of $A^T A$ is $\lambda = 5$ (with multiplicity $2$), so the singular values are $\sqrt{5}$ and $\sqrt{5}$. The only distinct singular value is $\sqrt{5}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A41): $\sqrt{5}$
