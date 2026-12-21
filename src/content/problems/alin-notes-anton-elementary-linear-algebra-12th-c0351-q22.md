---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 22
question_label: "5.5 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary-linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $P$ is a stochastic matrix whose entries are all greater than or equal to $\rho$, then the entries of $P^2$ are greater than or equal to $\rho$.

## Hint

Write an entry of $P^2$ as $(P^2)_{ij} = \sum_k p_{ik}p_{kj}$ and use that the $k$-th column of $P$ sums to 1.

## Solution

Since $P$ is stochastic, every entry satisfies $p_{kj} \ge 0$ and each column sums to 1. For any $i, j$,

$$(P^2)_{ij} = \sum_{k=1}^{n} p_{ik}p_{kj} \ge \sum_{k=1}^{n} \rho\, p_{kj} = \rho\sum_{k=1}^{n} p_{kj} = \rho$$

using $p_{ik} \ge \rho$ and $\sum_k p_{kj} = 1$. Hence every entry of $P^2$ is at least $\rho$.

