---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 11
question_label: "5.5 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider a Markov process with transition matrix

$$\begin{array}{lcc} & \text{State 1} & \text{State 2} \\ \text{State 1} & 0.2 & 0.1 \\ \text{State 2} & 0.8 & 0.9 \end{array}$$

a. What does the entry $0.2$ represent?

b. What does the entry $0.1$ represent?

c. If the system is in state 1 initially, what is the probability that it will be in state 2 at the next observation?

d. If the system has a 50% chance of being in state 1 initially, what is the probability that it will be in state 2 at the next observation?

## Hint

In a transition matrix the entry in row $i$, column $j$ is the probability of moving from state $j$ to state $i$ at the next observation.

## Solution

Write $P = \begin{bmatrix} 0.2 & 0.1 \\ 0.8 & 0.9 \end{bmatrix}$, where $p_{ij}$ is the probability of going from state $j$ to state $i$.

a. $0.2 = p_{11}$ is the probability that a system in state 1 is still in state 1 at the next observation.

b. $0.1 = p_{12}$ is the probability that a system in state 2 moves to state 1 at the next observation.

c. From state 1, the probability of being in state 2 next is $p_{21} = 0.8$.

d. With initial distribution $x_0 = (0.5, 0.5)$,

$$Px_0 = \begin{bmatrix} 0.2(0.5)+0.1(0.5) \\ 0.8(0.5)+0.9(0.5) \end{bmatrix} = \begin{bmatrix} 0.15 \\ 0.85 \end{bmatrix}$$

so the probability is $0.85$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q11.py` checks the matrix entries and the products.
