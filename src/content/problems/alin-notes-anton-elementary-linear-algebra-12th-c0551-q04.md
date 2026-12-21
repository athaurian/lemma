---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 4
question_label: "9.4 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the distinct singular values of $A$.

$$A = \begin{bmatrix} \sqrt{2} & 0 \\ 1 & \sqrt{2} \end{bmatrix}$$

## Hint

Form $A^T A$ and find its eigenvalues from the characteristic polynomial $\lambda^2 - (\operatorname{tr} A^T A)\lambda + \det(A^T A) = 0$.

## Solution

$$A^T A = \begin{bmatrix} \sqrt{2} & 1 \\ 0 & \sqrt{2} \end{bmatrix}\begin{bmatrix} \sqrt{2} & 0 \\ 1 & \sqrt{2} \end{bmatrix} = \begin{bmatrix} 3 & \sqrt{2} \\ \sqrt{2} & 2 \end{bmatrix}.$$
The characteristic polynomial is
$$\lambda^2 - 5\lambda + (6 - 2) = \lambda^2 - 5\lambda + 4 = (\lambda - 4)(\lambda - 1),$$
so the eigenvalues of $A^T A$ are $4$ and $1$. The singular values are $\sigma_1 = 2$ and $\sigma_2 = 1$, which are distinct.
