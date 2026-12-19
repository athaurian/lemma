---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q49"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 49
question_label: "9.6 #49"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

49. Show that the set of all partitions of a set with the relation $P_1 \preceq P_2$ if the partition $P_1$ is a refinement of the partition $P_2$ is a lattice. (See the preamble to Exercise 49 of Section 9.5.)

## Hint

A refinement $P_1 \preceq P_2$ means that every block of $P_1$ lies inside a block of $P_2$. The greatest lower bound of two partitions comes from intersecting their blocks, and the least upper bound comes from joining blocks that are linked across both partitions.

## Solution

Let $\Pi(S)$ be the set of partitions of $S$, ordered by refinement: $P_1 \preceq P_2$ iff every block of $P_1$ is contained in a block of $P_2$.

This is a partial order: it is reflexive (each partition refines itself), antisymmetric (mutual refinement forces the blocks to coincide), and transitive (containment is transitive).

Now let $P_1$ and $P_2$ be partitions. The blocks of the partition $P_1 \wedge P_2$ are the nonempty intersections $B_1 \cap B_2$ with $B_i \in P_i$ (this is a partition by Supplementary Exercise 23). Each $B_1 \cap B_2$ lies in $B_1$ and in $B_2$, so $P_1 \wedge P_2 \preceq P_1$ and $P_1 \wedge P_2 \preceq P_2$. If $Q \preceq P_1$ and $Q \preceq P_2$, each block of $Q$ lies in a single block of $P_1$ and in a single block of $P_2$, hence in one block $B_1 \cap B_2$, so $Q \preceq P_1 \wedge P_2$. Hence $P_1 \wedge P_2$ is the greatest lower bound.

For the least upper bound $P_1 \vee P_2$, form the graph on $S$ whose edges are the pairs of elements lying in the same block of $P_1$ or in the same block of $P_2$, and take its connected components. This is a partition refining any common upper bound of $P_1$ and $P_2$, and it is refined by every common upper bound, so it is the least upper bound.

Every pair has both bounds, so $\Pi(S)$ is a lattice.
