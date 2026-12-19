---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 43
question_label: "43"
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

Show that if a simple graph $G$ has $k$ connected components and these components have $n_1, n_2, \ldots, n_k$ vertices, respectively, then the number of edges of $G$ does not exceed
$$\sum_{i=1}^{k} C(n_i, 2).$$

## Hint

A simple graph on $n_i$ vertices has at most $\binom{n_i}{2}$ edges, and there are no edges between different components.

## Solution

Every edge of $G$ lies inside one connected component, so $|E(G)| = \sum_{i=1}^{k} |E(C_i)|$, where $C_i$ is the $i$th component with $n_i$ vertices. A simple graph on $n_i$ vertices has at most all $\binom{n_i}{2}$ possible edges, so $|E(C_i)| \le C(n_i, 2)$. Adding,
$$|E(G)| \le \sum_{i=1}^{k} C(n_i, 2). \blacksquare$$
