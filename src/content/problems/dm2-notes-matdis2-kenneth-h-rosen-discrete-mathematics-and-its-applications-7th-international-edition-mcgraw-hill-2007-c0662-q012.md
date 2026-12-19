---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q012"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 12
question_label: "10.1 Exercise 12"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

Let $G$ be an undirected graph with a loop at every vertex. Show that the relation $R$ on the set of vertices of $G$ such that $uRv$ if and only if there is an edge associated to $\{u, v\}$ is a symmetric, reflexive relation on $G$.

## Hint

Reuse the symmetry argument for unordered pairs, and use the loop at each vertex for reflexivity.

## Solution

Symmetric: if $uRv$, then $\{u,v\}$ is an edge. Since $\{u,v\} = \{v,u\}$, the same edge witnesses $vRu$.

Reflexive: for every vertex $u$ there is a loop at $u$, that is, an edge associated to $\{u,u\}$, so $uRu$ for every $u$.

The relation need not be irreflexive here precisely because loops are allowed.
