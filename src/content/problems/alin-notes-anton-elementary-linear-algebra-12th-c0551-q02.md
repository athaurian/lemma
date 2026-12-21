---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 2
question_label: "9.4 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the distinct singular values of $A$.

$$A = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}$$

## Hint

The singular values of a diagonal matrix are the absolute values of its diagonal entries, since $A^T A$ is diagonal with the squared entries on its diagonal.

## Solution

For a diagonal matrix,
$$A^T A = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}\begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix} = \begin{bmatrix} 9 & 0 \\ 0 & 16 \end{bmatrix},$$
so the eigenvalues of $A^T A$ are $\lambda_1 = 16$ and $\lambda_2 = 9$. The singular values are their square roots, $\sigma_1 = 4$ and $\sigma_2 = 3$, and these two values are distinct.
