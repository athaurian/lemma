---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q61"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 16
question_label: "16"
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

Show that a directed multigraph having no isolated vertices has an Euler circuit if and only if the graph is weakly connected and the in-degree and out-degree of each vertex are equal.

## Hint

An Euler circuit enters and leaves each vertex equally often. For the converse, build closed trails greedily and splice them together.

## Solution

($\Rightarrow$) An Euler circuit uses every edge exactly once, so at each vertex the number of used incoming edges equals the number of used outgoing edges: $\operatorname{in}(v) = \operatorname{out}(v)$ for all $v$. And the circuit connects all edges, hence all vertices (there are no isolated vertices), so the graph is weakly connected.

($\Leftarrow$) Suppose the graph is weakly connected with $\operatorname{in}(v) = \operatorname{out}(v)$ everywhere. Start at any vertex $v_0$ and repeatedly leave the current vertex along an unused outgoing edge. Whenever the walk enters a vertex, the number of used incoming edges minus used outgoing edges is $1$ there, so the balance $\operatorname{in} = \operatorname{out}$ guarantees an unused outgoing edge remains: the walk can only stop by returning to $v_0$, giving a closed trail $T$.

If edges remain, then because the graph is weakly connected and $T$ used at least one edge at every vertex it touched, some vertex $w$ of $T$ is incident with an unused edge. Starting at $w$, the same greedy argument gives another closed trail using only unused edges, which we splice into $T$ at $w$. Repeating until all edges are used gives an Euler circuit.
