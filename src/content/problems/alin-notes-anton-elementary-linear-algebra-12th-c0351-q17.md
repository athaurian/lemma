---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 17
question_label: "5.5 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Fill in the missing entries of the stochastic matrix

$$P = \begin{bmatrix} 7/10 & * & 1/5 \\ * & 3/10 & * \\ 1/10 & 3/5 & 3/10 \end{bmatrix}$$

and find its steady-state vector.

## Hint

The starred entries are forced by the condition that each column sums to 1, and the steady-state vector solves $Pq=q$ with $\sum q_i = 1$.

## Solution

Each column must sum to 1:

- first column: $7/10 + * + 1/10 = 1 \implies * = 1/5$
- second column: $* + 3/10 + 3/5 = 1 \implies * = 1/10$
- third column: $1/5 + * + 3/10 = 1 \implies * = 1/2$

So

$$P = \begin{bmatrix} 7/10 & 1/10 & 1/5 \\ 1/5 & 3/10 & 1/2 \\ 1/10 & 3/5 & 3/10 \end{bmatrix}$$

For the steady state solve $(I-P)q=0$ together with $q_1+q_2+q_3=1$. The system reduces to $q_1=q_2=q_3$, so $q = (1/3, 1/3, 1/3)$. Check: each row of $P$ also sums to 1, hence $P(1/3,1/3,1/3)^T = (1/3,1/3,1/3)^T$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q17.py` checks the completed matrix and its steady state.
