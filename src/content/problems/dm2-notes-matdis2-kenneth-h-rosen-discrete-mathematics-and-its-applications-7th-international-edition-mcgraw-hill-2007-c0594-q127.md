---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q127"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 127
question_label: "Exercise 36"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Given the directed graphs representing two relations, how can the directed graph of the union, intersection, symmetric difference, difference, and composition of these relations be found?

## Hint

The first four operations act edge by edge on the two digraphs, while composition joins an edge of one graph to an edge of the other through a common vertex.

## Solution

Let $R$ and $S$ be relations on a set $A$, given by their directed graphs $G_R$ and $G_S$ on the same vertex set. Keep all vertices and decide each edge $u \to v$ separately.

- Union $R \cup S$: include $u \to v$ when $G_R$ or $G_S$ contains it.
- Intersection $R \cap S$: include $u \to v$ when both $G_R$ and $G_S$ contain it.
- Symmetric difference $R \oplus S$: include $u \to v$ when exactly one of the two digraphs contains it.
- Difference $R - S$: include $u \to v$ when $G_R$ contains it but $G_S$ does not.
- Composition $S \circ R$: include $u \to v$ when $G_R$ contains $u \to w$ and $G_S$ contains $w \to v$ for at least one vertex $w$.

These rules are correct because each operation on relations is the corresponding operation on their sets of ordered pairs, performed entrywise on the adjacency matrices, and $(u, v) \in S \circ R$ exactly when $v$ is reachable from $u$ by a two-step path whose first edge lies in $R$ and whose second edge lies in $S$.
