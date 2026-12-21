---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/3 & 1/4 & 2/5 \\ 0 & 3/4 & 2/5 \\ 2/3 & 0 & 1/5 \end{bmatrix}$$

## Hint

Square $P$ to see that a power is positive. The steady-state vector solves $(I - P)\mathbf{q} = \mathbf{0}$ and must be a probability vector.

## Solution

Each column of $P$ sums to $1$, so $P$ is stochastic. Squaring,
$$P^2 = \begin{bmatrix} 17/45 & 13/48 & 47/150 \\ 4/15 & 9/16 & 19/50 \\ 16/45 & 1/6 & 23/75 \end{bmatrix},$$
whose entries are all positive, so $P$ is regular.

For the steady-state vector solve $(I - P)\mathbf{q} = \mathbf{0}$:
$$\begin{bmatrix} 2/3 & -1/4 & -2/5 \\ 0 & 1/4 & -2/5 \\ -2/3 & 0 & 4/5 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \\ q_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$
The second row gives $\frac{1}{4}q_2 = \frac{2}{5}q_3$, so $q_2 = \frac{8}{5}q_3$, and the third gives $\frac{4}{5}q_3 = \frac{2}{3}q_1$, so $q_1 = \frac{6}{5}q_3$. The first row is then satisfied. With $q_1 + q_2 + q_3 = 1$,
$$\frac{19}{5}q_3 = 1 \implies q_3 = \frac{5}{19}, \quad q_1 = \frac{6}{19}, \quad q_2 = \frac{8}{19}.$$
Hence
$$\mathbf{q} = \begin{bmatrix} 6/19 \\ 8/19 \\ 5/19 \end{bmatrix} \approx \begin{bmatrix} 0.3158 \\ 0.4211 \\ 0.2632 \end{bmatrix}.$$
