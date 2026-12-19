---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q33"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 54
question_label: "54"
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

Construct a graph $G$ with $\kappa(G) = 1$, $\lambda(G) = 2$, and $\min_{v \in V} \deg(v) = 3$.

## Hint

Take two copies of $K_4$ and join a single vertex $v$ of the first to two distinct vertices of the second. Then $v$ is a cut vertex and the two joining edges form an edge cut.

## Solution

Let $G$ consist of two copies of $K_4$, say on $\{v, p, q, r\}$ and on $\{a, b, c, d\}$, plus exactly two extra edges $\{v, a\}$ and $\{v, b\}$.

- $\kappa(G) = 1$: $v$ is a cut vertex, since removing $v$ separates the triangle $pqr$ from the $K_4$ on $a, b, c, d$.
- $\lambda(G) = 2$: deleting the two edges $\{v, a\}$ and $\{v, b\}$ disconnects the graph, so $\lambda \le 2$. There is no bridge (every edge lies on a cycle), so $\lambda = 2$.
- Minimum degree: $\deg(v) = 3 + 2 = 5$, $\deg(a) = \deg(b) = 4$, and all of $p, q, r, c, d$ have degree $3$. Hence $\min_v \deg(v) = 3$.

So $G$ has $\kappa(G) = 1 \le \lambda(G) = 2 \le \delta(G) = 3$.
