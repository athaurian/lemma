---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 1
question_label: "5.5 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, determine whether $A$ is a stochastic matrix. If $A$ is not stochastic, then explain why not.

a. $A = \begin{bmatrix} 0.4 & 0.3 \\ 0.6 & 0.7 \end{bmatrix}$

b. $A = \begin{bmatrix} 0.4 & 0.6 \\ 0.3 & 0.7 \end{bmatrix}$

c. $A = \begin{bmatrix} 1 & 1/2 & 1/3 \\ 0 & 0 & 1/3 \\ 0 & 1/2 & 1/3 \end{bmatrix}$

d. $A = \begin{bmatrix} 1/3 & 1/3 & 1/2 \\ 1/6 & 1/3 & -1/2 \\ 1/2 & 1/3 & 1 \end{bmatrix}$

## Hint

A stochastic matrix is a square matrix whose columns are probability vectors: every entry is nonnegative and every column sums to 1.

## Solution

Recall that a square matrix is stochastic when each column is a probability vector, meaning all entries are nonnegative and each column sums to 1.

a. All entries lie in $[0,1]$, and the columns sum to $0.4+0.6=1$ and $0.3+0.7=1$. Stochastic.

b. The columns sum to $0.4+0.3=0.7$ and $0.6+0.7=1.3$, so the second column is not a probability vector. Not stochastic.

c. All entries are nonnegative, and every column sums to 1:

$$1+0+0=1,\quad \tfrac{1}{2}+0+\tfrac{1}{2}=1,\quad \tfrac{1}{3}+\tfrac{1}{3}+\tfrac{1}{3}=1$$

Stochastic.

d. The entry $-1/2$ is negative, so the matrix is not stochastic (the columns do sum to 1, but a probability vector cannot have a negative entry).

## Verification

The column sums and entry signs are checked by `pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q01.py`.
