---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q068"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 68
question_label: "5.1 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q068.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, confirm by multiplication that $\mathbf{x}$ is an eigenvector of $A$, and find the corresponding eigenvalue.

$$A = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{bmatrix}, \quad \mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}$$

## Hint

Compute $A\mathbf{x}$. If the result is a scalar multiple of $\mathbf{x}$, that scalar is the eigenvalue.

## Solution

$$A\mathbf{x} = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 + 0 + 1 \\ 2 + 6 + 2 \\ 1 + 0 + 4 \end{bmatrix} = \begin{bmatrix} 5 \\ 10 \\ 5 \end{bmatrix}.$$

Since

$$\begin{bmatrix} 5 \\ 10 \\ 5 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix} = 5\,\mathbf{x},$$

and $\mathbf{x} \neq \mathbf{0}$, the vector $\mathbf{x}$ is an eigenvector of $A$ with eigenvalue $\lambda = 5$.
