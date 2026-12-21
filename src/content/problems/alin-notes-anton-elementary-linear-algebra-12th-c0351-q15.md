---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 15
question_label: "5.5 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that at some initial point in time 100,000 people live in a certain city and 25,000 people live in its suburbs. The Regional Planning Commission determines that each year 5% of the city population moves to the suburbs and 3% of the suburban population moves to the city.

a. Assuming that the total population remains constant, make a table that shows the populations of the city and its suburbs over a five-year period (round to the nearest integer).

b. Over the long term, how will the population be distributed between the city and its suburbs?

## Hint

Track the vector (city, suburbs) with the transition matrix whose columns are the stay-and-move probabilities, and compare with the steady-state vector.

## Solution

a. Each year the city keeps 95% of its people and gains 3% of the suburbs, while the suburbs keep 97% and gain 5% of the city:

$$P = \begin{bmatrix} 0.95 & 0.03 \\ 0.05 & 0.97 \end{bmatrix}$$

Starting from $x_0 = (100000, 25000)$ and rounding to the nearest integer:

| Year | City | Suburbs |
| --- | --- | --- |
| 0 | 100000 | 25000 |
| 1 | 95750 | 29250 |
| 2 | 91840 | 33160 |
| 3 | 88243 | 36757 |
| 4 | 84933 | 40067 |
| 5 | 81889 | 43111 |

b. The steady-state vector solves $0.05q_1 = 0.03q_2$, so $q_1/q_2 = 3/5$ and $q = (3/8, 5/8)$. Of the 125,000 people, the long-term distribution is $46{,}875$ in the city and $78{,}125$ in the suburbs, that is 37.5% city and 62.5% suburbs.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q15.py` reproduces the table and the steady state.
