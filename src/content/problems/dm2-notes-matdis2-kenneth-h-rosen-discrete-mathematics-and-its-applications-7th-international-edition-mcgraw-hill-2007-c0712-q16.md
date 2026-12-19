---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that a simple graph with at least two vertices has at least two vertices that are not cut vertices.

## Hint

Take a spanning tree of a connected component and look at two of its leaves: a leaf of a spanning tree cannot be a cut vertex of the graph.

## Solution

First let $G$ be connected with $|V| \ge 2$, and let $T$ be a spanning tree of $G$.

Claim: every leaf of $T$ is not a cut vertex of $G$. Let $x$ be a leaf of $T$. The tree $T - x$ is connected (a tree minus a leaf stays connected) and spans $V \setminus \{x\}$. Since $T - x$ is a subgraph of $G - x$, the graph $G - x$ is connected too. Hence removing $x$ does not disconnect $G$, so $x$ is not a cut vertex.

A tree with at least two vertices has at least two leaves (the two endpoints of a longest path, for instance), so $G$ has at least two non-cut vertices.

If $G$ is disconnected, apply the claim to a component with at least two vertices. Every other vertex outside that component is also not a cut vertex (its removal cannot merge or split the other components beyond what removal from its own component does, and a non-cut vertex of a component is a non-cut vertex of $G$). A graph with $n \ge 2$ vertices either has such a component (giving two non-cut vertices) or consists of $n \ge 2$ isolated vertices, all of which are non-cut. $\blacksquare$
