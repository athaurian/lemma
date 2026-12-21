---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that at some initial point in time 100,000 people live in a certain city and 25,000 people live in its suburbs. The Regional Planning Commission determines that each year 5% of the city population moves to the suburbs and 3% of the suburban population moves to the city.

(a) Assuming that the total population remains constant, make a table that shows the populations of the city and its suburbs over a five-year period (round to the nearest integer).

(b) Over the long term, how will the population be distributed between the city and its suburbs?

## Hint

Model the two populations as the state vector of a Markov chain with transition matrix $\begin{bmatrix} 0.95 & 0.03 \\ 0.05 & 0.97 \end{bmatrix}$ and find its steady-state vector for part (b).

## Solution

(a) Let $P = \begin{bmatrix} 0.95 & 0.03 \\ 0.05 & 0.97 \end{bmatrix}$, with the first component the city population and the second the suburban population. Starting from $\mathbf{x}_0 = \begin{bmatrix} 100000 \\ 25000 \end{bmatrix}$ and iterating $\mathbf{x}_{k+1} = P\mathbf{x}_k$:

| Year | City | Suburbs |
| --- | --- | --- |
| 0 | 100000 | 25000 |
| 1 | 95750 | 29250 |
| 2 | 91840 | 33160 |
| 3 | 88243 | 36757 |
| 4 | 84933 | 40067 |
| 5 | 81889 | 43111 |

(b) Solve $(I - P)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 = 1$. The first row gives $0.05q_1 = 0.03q_2$, so $q_2 = \frac{5}{3}q_1$, and
$$\frac{8}{3}q_1 = 1 \implies q_1 = \frac{3}{8}, \quad q_2 = \frac{5}{8}.$$
So in the long term $\frac{3}{8}$ of the 125,000 people, about 46,875, live in the city and $\frac{5}{8}$, about 78,125, live in the suburbs.
