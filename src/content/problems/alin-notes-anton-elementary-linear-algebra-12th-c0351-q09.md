---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 9
question_label: "5.5 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/2 & 1/2 & 0 \\ 1/4 & 1/2 & 1/3 \\ 1/4 & 0 & 2/3 \end{bmatrix}$$

## Hint

Compute $P^2$ to see that all entries become positive, then solve $(I-P)q=0$ with $q_1+q_2+q_3=1$.

## Solution

The entries are nonnegative and the columns sum to $1/2+1/4+1/4=1$, $1/2+1/2+0=1$, and $0+1/3+2/3=1$, so $P$ is stochastic. Moreover

$$P^2 = \begin{bmatrix} 3/8 & 1/2 & 1/6 \\ 5/24 & 3/8 & 11/18 \\ 5/24 & 1/8 & 5/9 \end{bmatrix}$$

has all entries positive, so $P$ is regular.

For the steady-state vector, $(I-P)q=0$ reads

$$\tfrac12 q_1 - \tfrac12 q_2 = 0, \quad -\tfrac14 q_1 + \tfrac12 q_2 - \tfrac13 q_3 = 0, \quad -\tfrac14 q_1 - \tfrac13 q_2 + \tfrac13 q_3 = 0$$

The first equation gives $q_1 = q_2$. Substituting into the second gives $\tfrac14 q_1 = \tfrac13 q_3$, so $q_3 = \tfrac34 q_1$. With $q_1+q_2+q_3 = \tfrac{11}{4}q_1 = 1$ we get $q_1 = q_2 = 4/11$ and $q_3 = 3/11$. Check:

$$P\begin{bmatrix} 4/11 \\ 4/11 \\ 3/11 \end{bmatrix} = \begin{bmatrix} 4/11 \\ 4/11 \\ 3/11 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q09.py` checks regularity and $Pq=q$.
