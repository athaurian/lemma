---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 14
question_label: "5.5 Exercise 14"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In a laboratory experiment, a mouse can choose one of two food types each day, type I or type II. Records show that if the mouse chooses type I on a given day, then there is a 75% chance that it will choose type I the next day, and if it chooses type II on one day, then there is a 50% chance that it will choose type II the next day.

a. Find a transition matrix for this phenomenon.

b. If the mouse chooses type I today, what is the probability that it will choose type I two days from now?

c. If the mouse chooses type II today, what is the probability that it will choose type II three days from now?

d. If there is a 10% chance that the mouse will choose type I today, what is the probability that it will choose type I tomorrow?

## Hint

Order the states as (type I, type II) and translate each "chance to repeat" into a diagonal entry, with the remainder going to the other state.

## Solution

a. With states ordered (I, II):

$$P = \begin{bmatrix} 0.75 & 0.5 \\ 0.25 & 0.5 \end{bmatrix}$$

b. $(P^2)_{11} = 0.75^2 + 0.5(0.25) = 0.5625+0.125 = 0.6875 = 11/16$.

c. $(P^2)_{22} = 0.5(0.25)+0.5^2 = 0.375$ and $(P^3)_{22} = 0.3125(0.5)+0.375(0.5) = 0.34375 = 11/32$.

d. With $x_0 = (0.1, 0.9)$, the type I probability tomorrow is $0.1(0.75)+0.9(0.5) = 0.075+0.45 = 0.525$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q14.py` checks the transition matrix and the three probabilities.
