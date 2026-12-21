---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 23
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The vector $\begin{bmatrix} 1/3 \\ 0 \\ 2/3 \end{bmatrix}$ is a probability vector.

(b) The matrix $\begin{bmatrix} 0.2 & 1 \\ 0.8 & 0 \end{bmatrix}$ is a regular stochastic matrix.

(c) The column vectors of a transition matrix are probability vectors.

(d) A steady-state vector for a Markov chain with transition matrix $P$ is any solution of the linear system $(I - P)\mathbf{q} = \mathbf{0}$.

(e) The square of every regular stochastic matrix is stochastic.

(f) A vector with real entries that sum to 1 is a probability vector.

(g) Every regular stochastic matrix has $\lambda = 1$ as an eigenvalue.

## Hint

Recall the definitions from this section, and use counterexamples to disprove the false statements.

## Solution

(a) True. The entries $1/3$, $0$, $2/3$ are nonnegative and sum to $1$.

(b) True. The matrix is stochastic (its columns sum to $1$), and
$$\begin{bmatrix} 0.2 & 1 \\ 0.8 & 0 \end{bmatrix}^2 = \begin{bmatrix} 0.84 & 0.2 \\ 0.16 & 0.8 \end{bmatrix}$$
is positive, so the matrix is regular.

(c) True. This is the definition of a transition matrix: column $j$ holds the probabilities of moving from state $j$ to each state, so it is a probability vector.

(d) False. A steady-state vector must also be a probability vector. For example, $\mathbf{q} = \mathbf{0}$ solves $(I - P)\mathbf{q} = \mathbf{0}$ but is not a steady-state vector. The steady-state vector is the unique probability-vector solution.

(e) True. $P^2$ is the product of two stochastic matrices, hence stochastic by Exercise 21.

(f) False. The entries must also be nonnegative. For example, $\begin{bmatrix} 2 \\ -1 \end{bmatrix}$ has real entries summing to $1$ but is not a probability vector.

(g) True. A regular stochastic matrix has a steady-state vector $\mathbf{q} \ne \mathbf{0}$ with $P\mathbf{q} = \mathbf{q}$, so $\lambda = 1$ is an eigenvalue.
