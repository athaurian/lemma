---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 121
question_label: "5.2 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 323 / book p. 309)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 15–16, the characteristic equation of a matrix $A$ is given. Find the size of the matrix and the possible dimensions of its eigenspaces.

a. $(\lambda - 1)(\lambda + 3)(\lambda - 5) = 0$
b. $\lambda^2(\lambda - 1)(\lambda - 2)^3 = 0$

## Hint

The size of $A$ is the degree of the characteristic polynomial, and an eigenspace whose eigenvalue has algebraic multiplicity $m$ has dimension between $1$ and $m$.

## Solution

For an $n \times n$ matrix, the characteristic polynomial has degree $n$. If an eigenvalue has algebraic multiplicity $m$, then its eigenspace has dimension at least $1$ (the eigenvalue has an eigenvector) and at most $m$.

a. The polynomial has degree $3$, so $A$ is $3 \times 3$. The eigenvalues $1$, $-3$, $5$ each have algebraic multiplicity $1$, so all three eigenspaces have dimension exactly $1$.

b. The polynomial has degree $2 + 1 + 3 = 6$, so $A$ is $6 \times 6$. The algebraic multiplicities are $2$ for $\lambda = 0$, $1$ for $\lambda = 1$, and $3$ for $\lambda = 2$. Therefore the eigenspace for $\lambda = 0$ has dimension $1$ or $2$, the eigenspace for $\lambda = 1$ has dimension $1$, and the eigenspace for $\lambda = 2$ has dimension $1$, $2$, or $3$.
