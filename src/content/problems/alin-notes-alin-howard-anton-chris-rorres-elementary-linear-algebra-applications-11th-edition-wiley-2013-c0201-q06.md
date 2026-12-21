---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

The set of all $n$-tuples of real numbers that have the form $(x, x, \ldots, x)$ with the standard operations on $\mathbb{R}^n$.

## Hint

Check closure: the sum and scalar multiples of constant tuples are again constant tuples.

## Solution

The set $W = \{(x, x, \ldots, x) : x \in \mathbb{R}\}$ is closed under both operations:
$$(x, \ldots, x) + (y, \ldots, y) = (x + y, \ldots, x + y), \qquad k(x, \ldots, x) = (kx, \ldots, kx),$$
and it contains $(0, \ldots, 0)$. Hence $W$ is a subspace of $\mathbb{R}^n$: Axioms 2-5 and 7-10 are inherited from $\mathbb{R}^n$, and Axioms 1 and 6 were just checked. Therefore $W$ is a vector space.
