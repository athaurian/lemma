---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

(a) If $P$ is a regular $n \times n$ stochastic matrix with steady-state vector $\mathbf{q}$, and if $\mathbf{e}_1, \mathbf{e}_2, \ldots, \mathbf{e}_n$ are the standard unit vectors in column form, what can you say about the behavior of the sequence
$$P\mathbf{e}_i, \quad P^2\mathbf{e}_i, \quad P^3\mathbf{e}_i, \ldots, \quad P^k\mathbf{e}_i, \ldots$$
as $k \to \infty$ for each $i = 1, 2, \ldots, n$?

(b) What does this tell you about the behavior of the column vectors of $P^k$ as $k \to \infty$?

## Hint

Each standard unit vector is a probability vector, so Theorem 5.5.1 applies to it. Note that $P^k\mathbf{e}_i$ is the $i$-th column of $P^k$.

## Solution

(a) Each $\mathbf{e}_i$ is a probability vector, so by Theorem 5.5.1(b) the sequence of state vectors $\mathbf{e}_i, P\mathbf{e}_i, P^2\mathbf{e}_i, \ldots$ converges to $\mathbf{q}$:
$$P^k\mathbf{e}_i \to \mathbf{q} \quad \text{as } k \to \infty, \quad \text{for each } i = 1, \ldots, n.$$

(b) The $i$-th column of $P^k$ is exactly $P^k\mathbf{e}_i$. Hence every column of $P^k$ converges to $\mathbf{q}$, which says that
$$P^k \to Q \quad \text{as } k \to \infty,$$
where $Q$ is the matrix each of whose columns is $\mathbf{q}$. This is Theorem 5.5.1(c).
