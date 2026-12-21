---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 7
question_label: "5.5 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/4 & 2/3 \\ 3/4 & 1/3 \end{bmatrix}$$

## Hint

A steady-state vector $q$ satisfies $Pq = q$ with the entries of $q$ summing to 1.

## Solution

The entries are nonnegative and the columns sum to $1/4+3/4=1$ and $2/3+1/3=1$, so $P$ is stochastic. Since every entry is positive, $P$ is regular.

For the steady-state vector solve $(I-P)q = 0$ together with $q_1+q_2=1$:

$$\begin{bmatrix} 3/4 & -2/3 \\ -3/4 & 2/3 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies \tfrac{3}{4}q_1 = \tfrac{2}{3}q_2 \implies q_1 = \tfrac{8}{9}q_2$$

With $q_1+q_2 = \tfrac{17}{9}q_2 = 1$, we get $q_2 = 9/17$ and $q_1 = 8/17$. Check:

$$P\begin{bmatrix} 8/17 \\ 9/17 \end{bmatrix} = \begin{bmatrix} 2/17 + 6/17 \\ 6/17 + 3/17 \end{bmatrix} = \begin{bmatrix} 8/17 \\ 9/17 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q07.py` checks regularity and $Pq=q$.
