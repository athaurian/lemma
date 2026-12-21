---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 1
question_label: "9.4 Exercise 1"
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

$$A = \begin{bmatrix} 1 & 2 & 0 \end{bmatrix}$$

## Hint

The singular values of $A$ are the square roots of the eigenvalues of $A^T A$ (equivalently, of $AA^T$ when that matrix is smaller). For a nonzero row vector there is only one nonzero singular value.

## Solution

Here $A$ is $1 \times 3$, so $AA^T$ is the $1 \times 1$ matrix
$$AA^T = \begin{bmatrix} 1 & 2 & 0 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} = 1^2 + 2^2 + 0^2 = 5.$$
Thus the eigenvalues of $AA^T$ are $5$ (once) and the singular values of $A$ are the square roots of the eigenvalues of $A^T A$, namely $\sqrt{5}$, $0$, $0$. The distinct singular values are therefore $\sqrt{5}$ and $0$.

## Rubric Notes

Official answer (Answers to Exercises, p. A41): $\sqrt{5}, 0$
