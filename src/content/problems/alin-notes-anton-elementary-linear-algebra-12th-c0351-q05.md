---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 5
question_label: "5.5 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, determine whether $P$ is a regular stochastic matrix.

a. $P = \begin{bmatrix} 1/5 & 1/7 \\ 4/5 & 6/7 \end{bmatrix}$

b. $P = \begin{bmatrix} 1/5 & 0 \\ 4/5 & 1 \end{bmatrix}$

c. $P = \begin{bmatrix} 1/5 & 1 \\ 4/5 & 0 \end{bmatrix}$

## Hint

A stochastic matrix is regular when some positive power of it has only positive entries.

## Solution

Each matrix is stochastic (nonnegative entries, columns summing to 1). Regularity is decided by looking for a power with all entries positive.

a. Every entry is already positive, so $P$ is regular.

b. Because $P$ is lower triangular with diagonal $1/5$ and $1$,

$$P^k = \begin{bmatrix} (1/5)^k & 0 \\ 1-(1/5)^k & 1 \end{bmatrix}$$

so the upper-right entry is $0$ for every $k$. Not regular.

c. Here

$$P^2 = \begin{bmatrix} 1/5 & 1 \\ 4/5 & 0 \end{bmatrix}\begin{bmatrix} 1/5 & 1 \\ 4/5 & 0 \end{bmatrix} = \begin{bmatrix} 21/25 & 1/5 \\ 4/25 & 4/5 \end{bmatrix}$$

has all entries positive, so $P$ is regular.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q05.py` checks stochasticity and the powers.
