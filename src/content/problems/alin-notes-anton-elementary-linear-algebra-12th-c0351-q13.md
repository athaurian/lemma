---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 13
question_label: "5.5 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

On a given day the air quality in a certain city is either good or bad. Records show that when the air quality is good on one day, then there is a 95% chance that it will be good the next day, and when the air quality is bad on one day, then there is a 45% chance that it will be bad the next day.

a. Find a transition matrix for this phenomenon.

b. If the air quality is good today, what is the probability that it will be good two days from now?

c. If the air quality is bad today, what is the probability that it will be bad three days from now?

d. If there is a 20% chance that the air quality will be good today, what is the probability that it will be good tomorrow?

## Hint

Take the states in the order good, bad and read each percentage as a column entry of the transition matrix.

## Solution

a. With states ordered (good, bad), good is followed by good with probability $0.95$ and by bad with $0.05$, while bad is followed by good with probability $0.55$ and by bad with $0.45$:

$$P = \begin{bmatrix} 0.95 & 0.55 \\ 0.05 & 0.45 \end{bmatrix}$$

b. The good-today distribution is $e_1$, so the answer is $(P^2)_{11} = 0.95^2+0.55(0.05) = 0.9025+0.0275 = 0.93$.

c. From bad today, $e_2$, the probability of bad after three days is $(P^3)_{22} = 0.142$, exactly $71/500$. For instance $(P^2)_{22} = 0.55(0.05)+0.45^2 = 0.23$ and $(P^3)_{22} = 0.23(0.45)+0.77(0.05) = 0.142$.

d. With $x_0 = (0.2, 0.8)$, the good probability tomorrow is $0.2(0.95)+0.8(0.55) = 0.19+0.44 = 0.63$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q13.py` checks the transition matrix and the three probabilities.
