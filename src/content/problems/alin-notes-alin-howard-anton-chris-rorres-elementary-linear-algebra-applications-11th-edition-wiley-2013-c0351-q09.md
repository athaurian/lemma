---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/2 & 1/2 & 0 \\ 1/4 & 1/2 & 1/3 \\ 1/4 & 0 & 2/3 \end{bmatrix}$$

## Hint

Square $P$ to see that a power is positive. The steady-state vector solves $(I - P)\mathbf{q} = \mathbf{0}$ and must be a probability vector.

## Solution

Each column of $P$ sums to $1$, so $P$ is stochastic. Squaring,
$$P^2 = \begin{bmatrix} 3/8 & 1/2 & 1/6 \\ 1/3 & 3/8 & 7/18 \\ 7/24 & 1/8 & 4/9 \end{bmatrix},$$
whose entries are all positive, so $P$ is regular.

For the steady-state vector solve $(I - P)\mathbf{q} = \mathbf{0}$:
$$\begin{bmatrix} 1/2 & -1/2 & 0 \\ -1/4 & 1/2 & -1/3 \\ -1/4 & 0 & 1/3 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \\ q_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$
The first row gives $q_1 = q_2$ and the third gives $\frac{1}{3}q_3 = \frac{1}{4}q_1$, so $q_3 = \frac{3}{4}q_1$. The second row is then satisfied. With $q_1 + q_2 + q_3 = 1$,
$$\frac{11}{4}q_1 = 1 \implies q_1 = \frac{4}{11}, \quad q_2 = \frac{4}{11}, \quad q_3 = \frac{3}{11}.$$
Hence
$$\mathbf{q} = \begin{bmatrix} 4/11 \\ 4/11 \\ 3/11 \end{bmatrix} \approx \begin{bmatrix} 0.3636 \\ 0.3636 \\ 0.2727 \end{bmatrix}.$$
