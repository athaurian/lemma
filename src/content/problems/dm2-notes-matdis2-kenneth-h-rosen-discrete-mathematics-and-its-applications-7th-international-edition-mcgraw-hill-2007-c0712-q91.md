---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q91"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q91.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Show that the Petersen graph, shown here, does not have a Hamilton circuit, but that the subgraph obtained by deleting a vertex $v$, and all edges incident with $v$, does have a Hamilton circuit.

![The Petersen graph of Exercise 46](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q91-fig1.svg)

## Hint

In the drawing, the graph is an outer 5-cycle, an inner 5-cycle and five spokes. Count how many star edges a Hamilton circuit would have to use.

## Solution

As drawn, the Petersen graph consists of an outer 5-cycle $a b c d e a$, an inner 5-cycle $f h j g i f$, and the five spokes $a f, b g, c h, d i, e j$.

**No Hamilton circuit.** Suppose $C$ is a Hamilton circuit. Every vertex has degree 3 and $C$ uses exactly two edges at each vertex, so the unused edges form a perfect matching. Let $s$ be the number of spokes in $C$. At an inner vertex whose spoke is in $C$, exactly one inner edge is used (two edges total), and at an inner vertex whose spoke is not in $C$, both inner edges are used. So the number of inner edges used is
$$s \cdot 1 + (5 - s) \cdot 2 = 10 - s.$$
The inner 5-cycle has only 5 edges, so $10 - s \le 5$, that is $s \ge 5$, hence $s = 5$: all spokes are used. Then every inner vertex uses exactly one inner edge, so the inner edges of $C$ form a set of 5 edges with exactly one edge at each of the 5 vertices, a perfect matching of an odd cycle, which is impossible. Contradiction.

**After deleting a vertex.** Delete $j$. Then
$$a, e, d, c, h, f, i, g, b, a$$
is a Hamilton circuit of the remaining 9 vertices: each consecutive pair (and the last with the first) is an edge, and every vertex except $j$ appears exactly once.

## Verification Note

The script below checks the edge set of the figure (3-regular, 15 edges), exhaustively confirms that no Hamilton circuit exists, and confirms that deleting any single vertex leaves a graph with a Hamilton circuit.
