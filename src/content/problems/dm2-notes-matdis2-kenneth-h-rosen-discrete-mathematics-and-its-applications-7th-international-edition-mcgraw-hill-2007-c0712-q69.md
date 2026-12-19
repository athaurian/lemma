---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q69"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 24
question_label: "24"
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

Devise an algorithm for constructing Euler circuits in directed graphs.

## Hint

Use the directed version of the splicing algorithm: greedy closed trails, then splice.

## Solution

Assume the digraph (no isolated vertices) is weakly connected and $\operatorname{in}(v) = \operatorname{out}(v)$ at every vertex.

1. Start at any vertex $v_0$ and follow unused edges in their direction, leaving each vertex by an unused outgoing edge, until returning to $v_0$ (this must happen by the in/out balance). This gives a closed directed trail $T$.
2. If unused edges remain, choose a vertex $w$ of $T$ incident with an unused edge (it exists by weak connectivity), build a closed directed trail from $w$ using only unused edges, and splice it into $T$ at $w$.
3. Repeat step 2 until every edge is used. The result is an Euler circuit.

This is the directed form of Hierholzer's algorithm and runs in linear time in the number of edges.
