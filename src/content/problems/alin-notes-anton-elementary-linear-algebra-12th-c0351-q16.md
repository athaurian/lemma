---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 16
question_label: "5.5 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that two competing television stations, station 1 and station 2, each have 50% of the viewer market at some initial point in time. Assume that over each one-year period station 1 captures 5% of station 2's market share and station 2 captures 10% of station 1's market share.

a. Make a table that shows the market share of each station over a five-year period.

b. Over the long term, how will the market share be distributed between the two stations?

## Hint

Station 1 keeps 90% of its share and gains 5% of station 2's, and the two entries of each column add to 1.

## Solution

a. The transition matrix is

$$P = \begin{bmatrix} 0.90 & 0.05 \\ 0.10 & 0.95 \end{bmatrix}$$

Starting from $(0.5, 0.5)$:

| Year | Station 1 | Station 2 |
| --- | --- | --- |
| 0 | 0.5000 | 0.5000 |
| 1 | 0.4750 | 0.5250 |
| 2 | 0.4538 | 0.5463 |
| 3 | 0.4357 | 0.5643 |
| 4 | 0.4203 | 0.5797 |
| 5 | 0.4073 | 0.5927 |

(Entries rounded to four decimal places.)

b. The steady-state vector solves $0.10q_1 = 0.05q_2$, so $q_2 = 2q_1$ and $q = (1/3, 2/3)$. In the long run station 1 has about 33.3% and station 2 about 66.7% of the market.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q16.py` reproduces the table and the steady state.
