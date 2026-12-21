---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

Consider a Markov process with transition matrix

| | State 1 | State 2 |
| --- | --- | --- |
| State 1 | 0 | $1/7$ |
| State 2 | 1 | $6/7$ |

(a) What does the entry $6/7$ represent?

(b) What does the entry $0$ represent?

(c) If the system is in state 1 initially, what is the probability that it will be in state 1 at the next observation?

(d) If the system has a 50% chance of being in state 1 initially, what is the probability that it will be in state 2 at the next observation?

## Hint

The entry $p_{ij}$ of a transition matrix is the probability of moving from state $j$ to state $i$ in one step, and the next state vector is $P\mathbf{x}$.

## Solution

Write $P = \begin{bmatrix} 0 & 1/7 \\ 1 & 6/7 \end{bmatrix}$.

(a) The entry $6/7 = p_{22}$ is the probability that a system in state 2 will be in state 2 at the next observation.

(b) The entry $0 = p_{11}$ is the probability that a system in state 1 will be in state 1 at the next observation.

(c) From state 1 the next state vector is the first column of $P$, so the probability of being in state 1 is $0$.

(d) The initial vector is $\begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$, and
$$P\begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} = \begin{bmatrix} 0.5(0) + 0.5(1/7) \\ 0.5(1) + 0.5(6/7) \end{bmatrix} = \begin{bmatrix} 1/14 \\ 13/14 \end{bmatrix},$$
so the probability of being in state 2 is $13/14 \approx 0.9286$.
