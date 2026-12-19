---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 49
question_label: "49"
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

Show that each of the graphs in Exercise 48 has no cut edges.

## Hint

Removing one edge from $C_n$, $W_n$, $K_{m,n}$ or $Q_n$ (with $n \ge 2$) leaves a connected graph. For $Q_n$ use the two copies of $Q_{n-1}$.

## Solution

a) $C_n$: removing an edge leaves the path $P_n$, connected.

b) $W_n$: a rim edge removal leaves the rim broken into a path but the hub still connects everything. A spoke removal leaves the rim cycle.

c) $K_{m,n}$ ($m, n \ge 2$): after removing an edge between the parts, every vertex of one part is still adjacent to all but at most one vertex of the other part, and since both parts have at least two vertices the graph stays connected.

d) $Q_n$ ($n \ge 2$): view $Q_n$ as two copies of $Q_{n-1}$ joined by $2^{n-1}$ matching edges. Removing one edge $e$: each copy of $Q_{n-1}$ remains connected (it either lost nothing or an edge, and $Q_{n-1}$ minus an edge is connected by part (d) applied inductively... for the base $Q_2 = C_4$, removing an edge leaves a path), and at least one matching edge other than $e$ joins the two copies because $2^{n-1} \ge 2$ for $n \ge 2$. So $Q_n - e$ is connected.

Hence no edge of these graphs is a cut edge. $\blacksquare$
