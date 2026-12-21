---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 34
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Let $T : R^3 \to R^3$ be the linear transformation whose standard matrix is the matrix $A$ in Exercise T1. Find a basis $S$ for $R^3$ for which $[T]_S$ is diagonal.

## Hint

The required basis is an eigenbasis of $A$. Find the eigenspaces of $A$ and take one vector from each, using two independent vectors from the eigenspace of the repeated eigenvalue.

## Solution

The eigenvalues of $A$ are $\lambda = 2$ (double) and $\lambda = 7$. Solving $(2I - A)x = 0$ gives the two-dimensional eigenspace

$$E_2 = \operatorname{span}\{(-4, 1, 0), (-4, 0, 1)\},$$

and solving $(7I - A)x = 0$ gives

$$E_7 = \operatorname{span}\{(3, -2, 1)\}.$$

Hence, taking

$$S = \{(-4, 1, 0), (-4, 0, 1), (3, -2, 1)\},$$

we obtain

$$[T]_S = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 7 \end{bmatrix}.$$
