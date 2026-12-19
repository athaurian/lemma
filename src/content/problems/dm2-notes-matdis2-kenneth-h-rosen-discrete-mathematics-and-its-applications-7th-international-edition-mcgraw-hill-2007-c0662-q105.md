---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q105"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 69
question_label: "10.2 Exercise 69"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the graph $G$ is its own converse if and only if the relation associated with $G$ (see Section 9.3) is symmetric.

## Hint

The relation is R = {(u,v) : u → v is an edge}; the converse graph represents the inverse relation.

## Solution

Let $R$ be the relation on $V$ with $uRv$ iff there is an edge $u \to v$. If $G$ is its own converse, then $u \to v$ is an edge iff $v \to u$ is, so $uRv \iff vRu$: $R$ is symmetric. Conversely, if $R$ is symmetric, then every edge $u \to v$ gives $vRu$, i.e., an edge $v \to u$, so $G$ contains the converse of each of its edges; applying this to both directions shows the edge sets of $G$ and $G^{conv}$ are equal, hence $G = G^{conv}$.
