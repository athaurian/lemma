---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 25
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a car rental agency has three locations, numbered 1, 2, and 3. A customer may rent a car from any of the three locations and return it to any of the three locations. Records show that cars are rented and returned in accordance with the following probabilities:

| Rented from Location | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Returned to Location 1 | 1/10 | 1/5 | 3/5 |
| Returned to Location 2 | 4/5 | 3/10 | 1/5 |
| Returned to Location 3 | 1/10 | 1/2 | 1/5 |

(a) Assuming that a car is rented from location 1, what is the probability that it will be at location 1 after two rentals?

(b) Assuming that this dynamical system can be modeled as a Markov chain, find the steady-state vector.

(c) If the rental agency owns 120 cars, how many parking spaces should it allocate at each location to be reasonably certain that it will have enough spaces for the cars over the long term? Explain your reasoning.

## Hint

The table is the transition matrix, read column by column. Use $P^2$ for part (a) and the steady-state vector for parts (b) and (c).

## Solution

The transition matrix is
$$P = \begin{bmatrix} 1/10 & 1/5 & 3/5 \\ 4/5 & 3/10 & 1/5 \\ 1/10 & 1/2 & 1/5 \end{bmatrix}.$$

(a) The probability of being at location 1 after two rentals, starting from location 1, is
$$(P^2)_{11} = \frac{1}{10}\cdot\frac{1}{10} + \frac{1}{5}\cdot\frac{4}{5} + \frac{3}{5}\cdot\frac{1}{10} = \frac{1}{100} + \frac{4}{25} + \frac{3}{50} = \frac{23}{100} = 0.23.$$

(b) Solve $(I - P)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 + q_3 = 1$. The system reduces to
$$q_2 = \frac{66}{46}q_1 = \frac{33}{23}q_1, \qquad q_3 = \frac{47}{46}q_1,$$
and normalization gives
$$\mathbf{q} = \begin{bmatrix} 46/159 \\ 66/159 \\ 47/159 \end{bmatrix} \approx \begin{bmatrix} 0.2893 \\ 0.4151 \\ 0.2956 \end{bmatrix}.$$

(c) Over the long term the fraction of the 120 cars at each location approaches the corresponding entry of $\mathbf{q}$, so the expected numbers of cars are
$$120\mathbf{q} \approx \begin{bmatrix} 34.7 \\ 49.8 \\ 35.5 \end{bmatrix}.$$
Allocating space for the long-term counts, rounded up, gives:

| Location | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Parking spaces | 35 | 50 | 36 |

The reasoning is that $P^k$ converges to the matrix with every column equal to $\mathbf{q}$, so no matter where the cars start, the long-term distribution is $\mathbf{q}$.
