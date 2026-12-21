---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 20
question_label: "5.5 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. If $P$ is a regular $n \times n$ stochastic matrix with steady-state vector $q$, and if $e_1, e_2, \ldots, e_n$ are the standard unit vectors in column form, what can you say about the behavior of the sequence

$$Pe_i, \quad P^2e_i, \quad P^3e_i, \ldots, \quad P^ke_i, \ldots$$

as $k \to \infty$ for each $i = 1, 2, \ldots, n$?

b. What does this tell you about the behavior of the column vectors of $P^k$ as $k \to \infty$?

## Hint

The vector $P^ke_i$ is the $i$-th column of $P^k$, and $P$ acts on each column of $P^k$ to give $P^{k+1}$.

## Solution

a. For a regular stochastic matrix, Theorem 5.5.1 states that $P^k$ converges entrywise to the matrix $Q$ whose columns are all the steady-state vector $q$. Since $P^ke_i$ is exactly the $i$-th column of $P^k$, we have

$$\lim_{k\to\infty} P^ke_i = q$$

for every $i = 1, 2, \ldots, n$.

b. It follows that every column vector of $P^k$ converges to $q$ as $k \to \infty$, so $P^k \to \begin{bmatrix} q & q & \cdots & q \end{bmatrix}$.

