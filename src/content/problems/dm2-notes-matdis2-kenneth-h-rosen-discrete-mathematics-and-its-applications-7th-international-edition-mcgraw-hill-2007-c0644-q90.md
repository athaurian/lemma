---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q90"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 90
question_label: "Supp. #23"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Suppose that $P_1 = \{A_1, A_2, \ldots, A_m\}$ and $P_2 = \{B_1, B_2, \ldots, B_n\}$ are both partitions of the set $S$. Show that the collection of nonempty subsets of the form $A_i \cap B_j$ is a partition of $S$ that is a refinement of both $P_1$ and $P_2$ (see the preamble to Exercise 49 of Section 9.5).

## Hint

Each element of $S$ lies in exactly one $A_i$ and exactly one $B_j$, so it lies in exactly one nonempty intersection. Refinement follows because $A_i \cap B_j \subseteq A_i$ and $\subseteq B_j$.

## Solution

Let $\mathcal{C} = \{A_i \cap B_j \neq \emptyset\}$.

The sets in $\mathcal{C}$ are nonempty by definition. They are pairwise disjoint: if $(A_i \cap B_j) \cap (A_{i'} \cap B_{j'}) \neq \emptyset$, then $A_i$ meets $A_{i'}$ and $B_j$ meets $B_{j'}$, which forces $i = i'$ and $j = j'$ because each family consists of disjoint blocks.

Their union is $S$: for $x \in S$ there are unique $i, j$ with $x \in A_i$ and $x \in B_j$, so $x \in A_i \cap B_j$ and the intersection is nonempty.

Hence $\mathcal{C}$ is a partition of $S$. It refines $P_1$ because every block $A_i \cap B_j$ is contained in $A_i$, and it refines $P_2$ because it is contained in $B_j$.
