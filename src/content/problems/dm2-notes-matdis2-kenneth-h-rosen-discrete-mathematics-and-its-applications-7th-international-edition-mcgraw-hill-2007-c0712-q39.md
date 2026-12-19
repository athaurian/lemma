---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q39"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 60
question_label: "60"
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

Show that the existence of a simple circuit of length $k$, where $k$ is an integer greater than 2, is an invariant for graph isomorphism.

## Hint

An isomorphism maps vertices to vertices and edges to edges, so it maps a circuit to a circuit of the same length.

## Solution

Let $f : V(G) \to V(H)$ be an isomorphism of graphs, and suppose $G$ has a simple circuit $v_1, v_2, \ldots, v_k, v_1$ of length $k$. Each $\{v_i, v_{i+1}\}$ (indices mod $k$) is an edge of $G$, so $\{f(v_i), f(v_{i+1})\}$ is an edge of $H$. Because $f$ is a bijection and $v_1, \ldots, v_k$ are distinct, $f(v_1), \ldots, f(v_k)$ are distinct, so $f(v_1), \ldots, f(v_k), f(v_1)$ is a simple circuit of length $k$ in $H$.

Applying the same argument to $f^{-1}$ shows the converse, so $G$ has a simple circuit of length $k$ if and only if $H$ does. Hence it is an isomorphism invariant. $\blacksquare$
