---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 143
question_label: "5.2 Exercise 37"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A$ is diagonalizable, then so is $A^k$ for every positive integer $k$.

## Hint

Write $A = PDP^{-1}$ with $D$ diagonal and compute $A^k$.

## Solution

Since $A$ is diagonalizable, there is an invertible matrix $P$ and a diagonal matrix $D$ with

$$A = PDP^{-1}.$$

For every positive integer $k$,

$$A^k = (PDP^{-1})^k = PD^kP^{-1},$$

because the inner factors $P^{-1}P$ cancel in pairs.

The power $D^k$ of a diagonal matrix is again diagonal, with the $k$-th powers of the diagonal entries of $D$ on its diagonal. Hence $A^k = P(D^k)P^{-1}$ with $P$ invertible and $D^k$ diagonal, so $A^k$ is diagonalizable.
