---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q62"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 725)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that a directed multigraph having no isolated vertices has an Euler path but not an Euler circuit if and only if the graph is weakly connected and the in-degree and out-degree of each vertex are equal for all but two vertices, one that has in-degree one larger than its out-degree and the other that has out-degree one larger than its in-degree.

## Hint

An Euler path from $s$ to $t$ balances at every vertex except the ends. For the converse, add the edge $t \to s$ and apply Exercise 16.

## Solution

($\Rightarrow$) Let the Euler path start at $s$ and end at $t$ (not an Euler circuit, so $s \neq t$). Every visit to a vertex other than the ends uses one incoming and one outgoing edge, so $\operatorname{in}(v) = \operatorname{out}(v)$ for $v \notin \{s, t\}$, while $\operatorname{out}(s) = \operatorname{in}(s) + 1$ and $\operatorname{in}(t) = \operatorname{out}(t) + 1$. The path covers every edge, so the graph is weakly connected.

($\Leftarrow$) Suppose the graph is weakly connected and all vertices balance except $s$ with $\operatorname{out}(s) = \operatorname{in}(s) + 1$ and $t$ with $\operatorname{in}(t) = \operatorname{out}(t) + 1$. Add one edge $t \to s$: now every vertex balances and the graph is weakly connected, so by Exercise 16 it has an Euler circuit. Deleting the added edge from this circuit leaves an Euler path from $s$ to $t$.
