---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, verify that $P$ is a regular stochastic matrix, and find the steady-state vector for the associated Markov chain.

$$P = \begin{bmatrix} 1/4 & 2/3 \\ 3/4 & 1/3 \end{bmatrix}$$

## Hint

Regularity follows because every entry is positive. The steady-state vector solves $(I - P)\mathbf{q} = \mathbf{0}$ and must be a probability vector.

## Solution

Every entry of $P$ is positive, so $P$ is stochastic and regular. For the steady-state vector solve $(I - P)\mathbf{q} = \mathbf{0}$:
$$\begin{bmatrix} 3/4 & -2/3 \\ -3/4 & 2/3 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$
The first row gives $\frac{3}{4}q_1 = \frac{2}{3}q_2$, so $q_1 = \frac{8}{9}q_2$. With $q_1 + q_2 = 1$,
$$\frac{17}{9}q_2 = 1 \implies q_2 = \frac{9}{17}, \quad q_1 = \frac{8}{17}.$$
Hence
$$\mathbf{q} = \begin{bmatrix} 8/17 \\ 9/17 \end{bmatrix} \approx \begin{bmatrix} 0.4706 \\ 0.5294 \end{bmatrix}.$$
