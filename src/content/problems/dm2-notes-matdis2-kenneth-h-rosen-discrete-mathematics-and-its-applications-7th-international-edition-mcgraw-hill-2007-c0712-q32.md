---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q32"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 53
question_label: "53"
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

Find $\kappa(K_{m,n})$ and $\lambda(K_{m,n})$, where $m$ and $n$ are positive integers.

## Hint

In $K_{m,n}$, deleting all vertices of the smaller part isolates the other part, and every vertex has degree $m$ or $n$.

## Solution

Both values are $\min(m, n)$: $\boxed{\kappa(K_{m,n}) = \lambda(K_{m,n}) = \min(m, n)}$.

For $\kappa$: if a set $S$ of vertices leaves at least one vertex in each part, the remaining graph is $K_{m',n'}$ with $m', n' \ge 1$, which is connected. So a vertex cut must contain one whole part, hence $|S| \ge \min(m,n)$. Deleting the smaller part achieves this, so $\kappa = \min(m,n)$.

For $\lambda$: every vertex has degree $m$ or $n$, so $\lambda \le \min(m, n)$. Conversely, after deleting fewer than $\min(m,n)$ edges, every vertex is still incident with an edge (a vertex of the smaller part has lost at most $\min(m,n)-1 < n$ edges), and any two vertices remain joined: a vertex $a$ in the first part and $b$ in the second are joined unless the edge $\{a,b\}$ was deleted, and then $a$ and $b$ share a common neighbour in the other part. Hence fewer than $\min(m,n)$ deletions cannot disconnect the graph, so $\lambda = \min(m,n)$.
