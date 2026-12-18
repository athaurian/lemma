---
id: "dm1-notes-mcs-mit-c0303-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 30
question_label: "8.30"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 337 / book p. 329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A real number is called quadratic when it is a root of a degree two polynomial with integer coefficients. Explain why there are only countably many quadratic reals.

## Hint

Enumerate the coefficient triples and note that each polynomial has at most two roots.

## Solution

Every quadratic real $x$ is a root of some polynomial
$$m z^2 + n z + p$$
with $m, n, p \in \mathbb{Z}$ and $m \ne 0$.

The set of triples $(m, n, p)$ is $\mathbb{Z}^3$, a finite product of the countable set $\mathbb{Z}$, hence countable (Corollary 8.1.10 and Problem 8.25).

For each fixed triple, the polynomial has at most two real roots, a finite set. The set of quadratic reals is therefore the union over all triples of these finite root sets, a countable union of finite sets. Problem 8.24 shows that such a union is countable.
