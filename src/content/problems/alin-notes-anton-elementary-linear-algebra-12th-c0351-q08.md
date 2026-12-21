---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 8
question_label: "5.5 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 0.2 & 0.6 \\ 0.8 & 0.4 \end{bmatrix}$$

## Hint

The steady-state vector solves $Pq=q$ and has entries summing to 1.

## Solution

The entries are nonnegative and both columns sum to 1 ($0.2+0.8=1$, $0.6+0.4=1$), so $P$ is stochastic. Every entry is positive, so $P$ is regular.

For the steady-state vector, $(I-P)q=0$ gives

$$0.8q_1 - 0.6q_2 = 0 \implies q_1 = \tfrac{3}{4}q_2$$

Together with $q_1+q_2=1$ this yields $q_2 = 4/7$ and $q_1 = 3/7$. Check:

$$P\begin{bmatrix} 3/7 \\ 4/7 \end{bmatrix} = \begin{bmatrix} 0.2(3/7)+0.6(4/7) \\ 0.8(3/7)+0.4(4/7) \end{bmatrix} = \begin{bmatrix} 3/7 \\ 4/7 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q08.py` checks regularity and $Pq=q$.
