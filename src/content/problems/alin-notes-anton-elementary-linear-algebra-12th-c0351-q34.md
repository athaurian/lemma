---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 34
question_label: "Chapter 5 Supplementary Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the eigenvalues of the matrix

$$A = \begin{bmatrix} c_1 & c_2 & \cdots & c_n \\ c_1 & c_2 & \cdots & c_n \\ \vdots & \vdots & & \vdots \\ c_1 & c_2 & \cdots & c_n \end{bmatrix}$$

## Hint

Every row is the same vector, so $A$ has rank at most 1. Look at the vector of all 1's.

## Solution

Write $A = \mathbf{1}\,c^T$ where $\mathbf{1}$ is the column of all 1's and $c^T = (c_1, \ldots, c_n)$. For $u = \mathbf{1}$,

$$Au = \mathbf{1}(c^Tu) = (c_1 + c_2 + \cdots + c_n)u,$$

so $\lambda_1 = c_1 + \cdots + c_n$ is an eigenvalue with eigenvector $\mathbf{1}$.

For any vector $x$ with $c^Tx = 0$ we have $Ax = \mathbf{1}(c^Tx) = 0$, and the hyperplane $c^Tx = 0$ has dimension $n-1$ (when $c \neq 0$). Hence $0$ is an eigenvalue of multiplicity $n-1$. The eigenvalues are

$$c_1 + c_2 + \cdots + c_n, \quad 0, \ldots, 0.$$

(If every $c_i = 0$ then $A = 0$ and all eigenvalues are $0$.)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q34.py` checks the eigenvalues for a random choice of the $c_i$.
