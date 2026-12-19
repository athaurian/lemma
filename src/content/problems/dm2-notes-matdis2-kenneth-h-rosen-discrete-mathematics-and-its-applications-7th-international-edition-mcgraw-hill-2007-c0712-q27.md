---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q27"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 48
question_label: "48"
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

Show that each of the following graphs has no cut vertices.

a) $C_n$ where $n \ge 3$

b) $W_n$ where $n \ge 3$

c) $K_{m,n}$ where $m \ge 2$ and $n \ge 2$

d) $Q_n$ where $n \ge 2$

## Hint

After deleting one vertex, exhibit a spanning path or connected subgraph. $C_n$ becomes a path and $W_n$ keeps its rim. $K_{m,n}$ keeps a smaller complete bipartite graph, and $Q_n$ splits into two connected halves.

## Solution

a) $C_n - v$ is the path $P_{n-1}$ on the remaining $n-1 \ge 2$ vertices, which is connected.

b) $W_n$ consists of an $n$-cycle (the rim) plus a hub adjacent to every rim vertex. Removing the hub leaves the rim $C_n$, connected. Removing a rim vertex leaves a path on the other rim vertices, all joined to the hub, hence connected.

c) Removing any vertex from $K_{m,n}$ leaves $K_{m-1,n}$ or $K_{m,n-1}$ with both parts nonempty (as $m, n \ge 2$), which is connected.

d) $Q_n$ is the graph whose vertices are the bit strings of length $n$, adjacent when they differ in one bit. We show $Q_n - v$ is connected by induction on $n \ge 2$. $Q_2 = C_4$, and removing a vertex leaves a path. For $n \ge 3$, view $Q_n$ as two copies of $Q_{n-1}$ joined by perfect matching edges. If $v$ is in the first copy, then by induction the first copy minus $v$ is connected, the second copy is connected, and at least one matching edge joins them, so $Q_n - v$ is connected.

In every case deleting one vertex leaves the graph connected, so none of these graphs has a cut vertex. $\blacksquare$
