---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

If $P$ is a regular stochastic matrix with steady-state vector $\mathbf{q}$, what can you say about the sequence of products
$$P\mathbf{q}, \quad P^2\mathbf{q}, \quad P^3\mathbf{q}, \ldots, \quad P^k\mathbf{q}, \ldots$$
as $k \to \infty$?

## Hint

A steady-state vector satisfies $P\mathbf{q} = \mathbf{q}$.

## Solution

By definition of the steady-state vector, $P\mathbf{q} = \mathbf{q}$. Multiplying by $P$ repeatedly,
$$P^2\mathbf{q} = P(P\mathbf{q}) = P\mathbf{q} = \mathbf{q}, \qquad P^3\mathbf{q} = \mathbf{q}, \qquad \ldots, \qquad P^k\mathbf{q} = \mathbf{q} \text{ for every } k.$$
The sequence is therefore constant, and it converges to $\mathbf{q}$ as $k \to \infty$. This is exactly the behavior expected from Theorem 5.5.1: starting from the steady-state vector, the Markov chain stays at the steady state.
