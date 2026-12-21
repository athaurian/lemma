---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 82
question_label: "7.2 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q82.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$

## Hint

Compute $\det(\lambda I - A)$ and factor it. The dimension of each eigenspace is the nullity of the corresponding matrix $\lambda I - A$.

## Solution

$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda - 1 & -2 \\ -2 & \lambda - 4 \end{bmatrix} = (\lambda - 1)(\lambda - 4) - 4 = \lambda^2 - 5\lambda = \lambda(\lambda - 5).$$

The characteristic equation is $\lambda(\lambda - 5) = 0$, so the eigenvalues are $\lambda = 0$ and $\lambda = 5$. Both roots are simple, so each eigenspace has dimension $1$.
