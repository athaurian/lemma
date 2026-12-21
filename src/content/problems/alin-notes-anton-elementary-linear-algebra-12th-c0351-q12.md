---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 12
question_label: "5.5 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider a Markov process with transition matrix

$$\begin{array}{lcc} & \text{State 1} & \text{State 2} \\ \text{State 1} & 0 & 1/7 \\ \text{State 2} & 1 & 6/7 \end{array}$$

a. What does the entry $6/7$ represent?

b. What does the entry $0$ represent?

c. If the system is in state 1 initially, what is the probability that it will be in state 1 at the next observation?

d. If the system has a 50% chance of being in state 1 initially, what is the probability that it will be in state 2 at the next observation?

## Hint

Entry $p_{ij}$ of the transition matrix is the probability of moving from state $j$ to state $i$ in one step.

## Solution

Here $P = \begin{bmatrix} 0 & 1/7 \\ 1 & 6/7 \end{bmatrix}$.

a. $6/7 = p_{22}$ is the probability that a system in state 2 remains in state 2 at the next observation.

b. $0 = p_{11}$ is the probability that a system in state 1 remains in state 1, so from state 1 the system moves to state 2 with probability 1.

c. From state 1, the probability of being in state 1 next is $p_{11} = 0$.

d. With $x_0 = (0.5, 0.5)$,

$$Px_0 = \begin{bmatrix} 0(0.5)+\tfrac17(0.5) \\ 1(0.5)+\tfrac67(0.5) \end{bmatrix} = \begin{bmatrix} 1/14 \\ 13/14 \end{bmatrix}$$

so the probability is $13/14 \approx 0.929$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q12.py` checks the matrix entries and the products.
