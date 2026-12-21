---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 23
question_label: "5.5 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "true"
  - "true"
  - "false"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

a. The vector $\begin{bmatrix} 1/3 \\ 0 \\ 2/3 \end{bmatrix}$ is a probability vector.

b. The matrix $\begin{bmatrix} 0.2 & 1 \\ 0.8 & 0 \end{bmatrix}$ is a regular stochastic matrix.

c. The column vectors of a transition matrix are probability vectors.

d. A steady-state vector for a Markov chain with transition matrix $P$ is any solution of the linear system $(I-P)q = 0$.

e. The square of every regular stochastic matrix is stochastic.

f. A vector with real entries that sum to 1 is a probability vector.

g. Every regular stochastic matrix has $\lambda = 1$ as an eigenvalue.

## Hint

Test every statement against the definitions: probability vector (nonnegative entries summing to 1), stochastic matrix (columns are probability vectors), and regular (some power positive).

## Solution

a. True. The entries $1/3, 0, 2/3$ are nonnegative and sum to 1.

b. True. The columns sum to 1 and $P^2 = \begin{bmatrix} 0.84 & 0.2 \\ 0.16 & 0.8 \end{bmatrix}$ is positive, so $P$ is regular.

c. True. This is the defining property of a transition matrix.

d. False. $(I-P)q=0$ also has non-probability solutions, such as $q=0$ and scalar multiples of a steady-state vector that do not sum to 1. A steady-state vector must additionally be a probability vector.

e. True. A product of stochastic matrices is stochastic (Exercise 21), and $P^2$ is stochastic in particular.

f. False. For example $(2, -1)$ has real entries summing to 1 but a negative entry.

g. True. Every stochastic matrix has $\lambda = 1$ as an eigenvalue: since the columns sum to 1, the vector $(1,1,\ldots,1)^T$ is an eigenvector of $P^T$ with eigenvalue 1, and $P$ and $P^T$ have the same eigenvalues.

