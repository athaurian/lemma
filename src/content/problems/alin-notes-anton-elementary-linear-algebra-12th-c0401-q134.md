---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 134
question_label: "7.3 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q134.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, determine by inspection whether the matrix is positive definite, negative definite, indefinite, positive semidefinite, or negative semidefinite.

18. a. $\begin{bmatrix} 2 & 0 \\ 0 & -5 \end{bmatrix}$

b. $\begin{bmatrix} -2 & 0 \\ 0 & -5 \end{bmatrix}$

c. $\begin{bmatrix} 2 & 0 \\ 0 & 5 \end{bmatrix}$

d. $\begin{bmatrix} 0 & 0 \\ 0 & -5 \end{bmatrix}$

e. $\begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$

## Hint

A diagonal matrix has its diagonal entries as eigenvalues, so the signs of those entries decide the category.

## Solution

Each matrix is diagonal, so the eigenvalues are the diagonal entries.

**a.** The eigenvalues are $2$ and $-5$, of opposite signs, so the matrix is indefinite.

**b.** The eigenvalues are $-2$ and $-5$, both negative, so the matrix is negative definite.

**c.** The eigenvalues are $2$ and $5$, both positive, so the matrix is positive definite.

**d.** The eigenvalues are $0$ and $-5$, all nonpositive with a zero, so the matrix is negative semidefinite.

**e.** The eigenvalues are $2$ and $0$, all nonnegative with a zero, so the matrix is positive semidefinite.
