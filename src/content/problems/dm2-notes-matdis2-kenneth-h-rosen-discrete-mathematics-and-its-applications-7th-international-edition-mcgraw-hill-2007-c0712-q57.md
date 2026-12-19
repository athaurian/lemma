---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q57"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 12
question_label: "12"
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

Devise a procedure, similar to Algorithm 1, for constructing Euler paths in multigraphs.

## Hint

If exactly two vertices have odd degree, start at one of them and follow unused edges, splicing in cycles whenever the trail gets stuck.

## Solution

Assume the multigraph is connected (ignoring isolated vertices) and has exactly two odd-degree vertices $s$ and $t$ (if it has none, an Euler circuit from Algorithm 1 is also an Euler path).

1. Start at $s$ and build a trail, always leaving the current vertex along an unused edge, until no unused edge remains at the current vertex. Because only $s$ and $t$ have odd degree, the trail can only stop at $t$.
2. If unused edges remain, they form a subgraph $H$. Since the graph is connected, $H$ has a vertex $w$ in common with the trail built so far. Start a new closed trail at $w$ inside $H$ (every vertex of $H$ has even degree), and splice it into the first trail at $w$.
3. Repeat step 2 until every edge is used.

The result is a trail using every edge exactly once, i.e. an Euler path from $s$ to $t$.
