---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 55
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

If $T_A$ is multiplication by a matrix $A$ with three columns, then the kernel of $T_A$ is one of four possible geometric objects. What are they? Explain how you reached your conclusion.

## Hint

The kernel is the solution space of $A\mathbf{x} = \mathbf{0}$ in $\mathbb{R}^3$, and its dimension is $3 - \operatorname{rank}(A)$.

## Solution

The matrix $A$ is $m \times 3$, so the kernel consists of the solutions of $A\mathbf{x} = \mathbf{0}$ in $\mathbb{R}^3$, which is a subspace of dimension $3 - \operatorname{rank}(A)$. The rank can be $0$, $1$, $2$, or $3$, so the possible kernels are:

- The whole space $\mathbb{R}^3$ (rank 0, the zero matrix).
- A plane through the origin (rank 1).
- A line through the origin (rank 2).
- The origin only, $\{\mathbf{0}\}$ (rank 3).

These are exactly the subspaces of $\mathbb{R}^3$ of dimensions 3, 2, 1, and 0.
