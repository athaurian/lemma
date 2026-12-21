---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 83
question_label: "7.2 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q83.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 1 & -4 & 2 \\ -4 & 1 & -2 \\ 2 & -2 & -2 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ and factor the cubic. A repeated root of a symmetric matrix contributes an eigenspace of the same dimension as its multiplicity.

## Solution

$$\det(\lambda I - A) = \det\begin{bmatrix} \lambda - 1 & 4 & -2 \\ 4 & \lambda - 1 & 2 \\ -2 & 2 & \lambda + 2 \end{bmatrix} = (\lambda - 6)(\lambda + 3)^2.$$

The characteristic equation is $(\lambda - 6)(\lambda + 3)^2 = 0$, so the eigenvalues are $\lambda = 6$ and $\lambda = -3$. Since $A$ is symmetric, each eigenspace dimension equals the multiplicity of its eigenvalue: $\dim E_6 = 1$ and $\dim E_{-3} = 2$.
