---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 6
question_label: "5.5 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, determine whether $P$ is a regular stochastic matrix.

a. $P = \begin{bmatrix} 1/2 & 1 \\ 1/2 & 0 \end{bmatrix}$

b. $P = \begin{bmatrix} 1 & 2/3 \\ 0 & 1/3 \end{bmatrix}$

c. $P = \begin{bmatrix} 3/4 & 1/3 \\ 1/4 & 2/3 \end{bmatrix}$

## Hint

Check that $P$ is stochastic first, then decide whether some power $P^k$ is entirely positive.

## Solution

Each matrix is stochastic (nonnegative entries, columns summing to 1).

a. $P^2 = \begin{bmatrix} 3/4 & 1/2 \\ 1/4 & 1/2 \end{bmatrix}$ is positive, so $P$ is regular.

b. $P$ is upper triangular with diagonal entries $1$ and $1/3$, so

$$P^k = \begin{bmatrix} 1 & 1-(1/3)^k \\ 0 & (1/3)^k \end{bmatrix}$$

has a zero in the lower-left corner for every $k$. Not regular.

c. Every entry is positive, so $P$ is regular.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q06.py` checks stochasticity and the powers.
