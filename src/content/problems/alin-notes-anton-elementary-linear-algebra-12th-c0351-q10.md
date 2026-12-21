---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 10
question_label: "5.5 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/3 & 1/4 & 2/5 \\ 0 & 3/4 & 2/5 \\ 2/3 & 0 & 1/5 \end{bmatrix}$$

## Hint

Regularity follows once a power is positive, and the steady-state vector solves $(I-P)q=0$ with the entries summing to 1.

## Solution

The entries are nonnegative and each column sums to 1 ($1/3+0+2/3$, $1/4+3/4+0$, $2/5+2/5+1/5$), so $P$ is stochastic. And

$$P^2 = \begin{bmatrix} 31/90 & 5/24 & 31/75 \\ 23/60 & 9/16 & 19/50 \\ 11/45 & 1/6 & 9/25 \end{bmatrix}$$

has all entries positive, so $P$ is regular.

For the steady state solve $(I-P)q=0$:

$$\tfrac23 q_1 - \tfrac14 q_2 - \tfrac25 q_3 = 0, \quad -\tfrac34 q_2 + \tfrac25 q_3 = 0, \quad -\tfrac23 q_1 + \tfrac45 q_3 = 0$$

The third equation gives $q_1 = \tfrac65 q_3$ and the second gives $q_2 = \tfrac{8}{15}q_3$. The sum is $\left(\tfrac{18}{15}+\tfrac{8}{15}+\tfrac{15}{15}\right)q_3 = \tfrac{41}{15}q_3 = 1$, so $q_3 = 5/19$, $q_1 = 6/19$, $q_2 = 8/19$. Check:

$$P\begin{bmatrix} 6/19 \\ 8/19 \\ 5/19 \end{bmatrix} = \begin{bmatrix} 6/19 \\ 8/19 \\ 5/19 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q10.py` checks regularity and $Pq=q$.
