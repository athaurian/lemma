---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

29. (a) Let $T : V \to \mathbb{R}^3$ be a linear transformation from a vector space $V$ to $\mathbb{R}^3$. Geometrically, what are the possibilities for the range of $T$?

(b) Let $T : \mathbb{R}^3 \to W$ be a linear transformation from $\mathbb{R}^3$ to a vector space $W$. Geometrically, what are the possibilities for the kernel of $T$?

## Hint

The range of $T$ is a subspace of the target space, and the kernel is a subspace of the domain. In $\mathbb{R}^3$ the proper subspaces are lines and planes through the origin, with the trivial subspace as the smallest case.

## Solution

(a) The range $R(T)$ is a subspace of $\mathbb{R}^3$, so it is one of:
- the zero subspace $\{\mathbf{0}\}$ (a point)
- a line through the origin (dimension $1$)
- a plane through the origin (dimension $2$)
- all of $\mathbb{R}^3$ (dimension $3$)

(b) The kernel is also a subspace of $\mathbb{R}^3$, so it is one of:
- the zero subspace $\{\mathbf{0}\}$ (when $T$ is one-to-one)
- a line through the origin (nullity $1$)
- a plane through the origin (nullity $2$)
- all of $\mathbb{R}^3$ (when $T$ is the zero transformation)
