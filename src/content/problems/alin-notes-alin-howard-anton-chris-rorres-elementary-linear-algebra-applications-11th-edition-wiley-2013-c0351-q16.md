---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that two competing television stations, station 1 and station 2, each have 50% of the viewer market at some initial point in time. Assume that over each one-year period station 1 captures 5% of station 2's market share and station 2 captures 10% of station 1's market share.

(a) Make a table that shows the market share of each station over a five-year period.

(b) Over the long term, how will the market share be distributed between the two stations?

## Hint

Model the market shares as the state vector of a Markov chain with transition matrix $\begin{bmatrix} 0.90 & 0.05 \\ 0.10 & 0.95 \end{bmatrix}$ and find its steady-state vector for part (b).

## Solution

(a) Let $P = \begin{bmatrix} 0.90 & 0.05 \\ 0.10 & 0.95 \end{bmatrix}$, with the first component the share of station 1 and the second the share of station 2. Starting from $\mathbf{x}_0 = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$ and iterating $\mathbf{x}_{k+1} = P\mathbf{x}_k$:

| Year | Station 1 | Station 2 |
| --- | --- | --- |
| 0 | 0.5 | 0.5 |
| 1 | 0.475 | 0.525 |
| 2 | 0.45375 | 0.54625 |
| 3 | 0.4356875 | 0.5643125 |
| 4 | 0.420334375 | 0.579665625 |
| 5 | 0.40728421875 | 0.59271578125 |

(b) Solve $(I - P)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 = 1$. The first row gives $0.10q_1 = 0.05q_2$, so $q_2 = 2q_1$, and
$$3q_1 = 1 \implies q_1 = \frac{1}{3}, \quad q_2 = \frac{2}{3}.$$
So in the long term station 1 holds about $33.3\%$ of the market and station 2 about $66.7\%$.
