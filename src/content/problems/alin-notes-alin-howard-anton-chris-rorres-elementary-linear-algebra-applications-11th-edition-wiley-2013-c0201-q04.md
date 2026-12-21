---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 4
question_label: "4"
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

The set of all pairs of real numbers of the form $(x, 0)$ with the standard operations on $\mathbb{R}^2$.

## Hint

Show the set is closed under addition and scalar multiplication: it is the $x$-axis inside $\mathbb{R}^2$.

## Solution

The set $W = \{(x, 0) : x \in \mathbb{R}\}$ is closed under both operations:
$$(x, 0) + (x', 0) = (x + x', 0), \qquad k(x, 0) = (kx, 0),$$
and it is nonempty, containing $(0, 0)$. Hence $W$ is a subspace of $\mathbb{R}^2$, and Axioms 2-5 and 7-10 are inherited from $\mathbb{R}^2$. With Axioms 1 and 6 checked above, all ten axioms hold and $W$ is a vector space.
