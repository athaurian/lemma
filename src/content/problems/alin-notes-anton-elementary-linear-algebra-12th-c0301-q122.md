---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 122
question_label: "5.2 Exercise 16"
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

a. $\lambda^3(\lambda^2 - 5\lambda - 6) = 0$
b. $\lambda^3 - 3\lambda^2 + 3\lambda - 1 = 0$

## Hint

Factor each polynomial first, then read off the degree and the algebraic multiplicities.

## Solution

For an $n \times n$ matrix, the characteristic polynomial has degree $n$. If an eigenvalue has algebraic multiplicity $m$, then its eigenspace has dimension between $1$ and $m$.

a. Factor:

$$\lambda^3(\lambda^2 - 5\lambda - 6) = \lambda^3(\lambda - 6)(\lambda + 1).$$

The degree is $3 + 1 + 1 = 5$, so $A$ is $5 \times 5$. The algebraic multiplicities are $3$ for $\lambda = 0$, $1$ for $\lambda = 6$, and $1$ for $\lambda = -1$. Therefore the possible eigenspace dimensions are $1$, $2$, or $3$ for $\lambda = 0$, and $1$ for each of $\lambda = 6$ and $\lambda = -1$.

b. Recognize the binomial expansion:

$$\lambda^3 - 3\lambda^2 + 3\lambda - 1 = (\lambda - 1)^3.$$

The degree is $3$, so $A$ is $3 \times 3$, and the only eigenvalue is $\lambda = 1$ with algebraic multiplicity $3$. Its eigenspace can have dimension $1$, $2$, or $3$.
