---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q70"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Devise an algorithm for constructing Euler paths in directed graphs.

## Hint

Start at the vertex with out-degree one larger than in-degree, and use the directed circuit algorithm for the rest.

## Solution

Assume the digraph (no isolated vertices) is weakly connected, with exactly two unbalanced vertices: $s$ ($\operatorname{out}(s) = \operatorname{in}(s) + 1$) and $t$ ($\operatorname{in}(t) = \operatorname{out}(t) + 1$), all others balanced. If every vertex is balanced, any Euler circuit of the algorithm in Exercise 24 is also an Euler path.

1. Add the edge $t \to s$ and construct an Euler circuit of the resulting digraph with the algorithm of Exercise 24.
2. Delete the added edge from that circuit. The remaining closed walk breaks into a directed path from $s$ to $t$ using every original edge exactly once.

Alternatively, run the greedy trail from $s$ directly: it can stop only at $t$, and splice directed cycles as in Exercise 24.
