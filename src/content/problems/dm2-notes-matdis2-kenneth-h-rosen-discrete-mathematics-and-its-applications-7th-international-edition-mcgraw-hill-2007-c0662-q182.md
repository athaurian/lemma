---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q182"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 1
question_label: "10.4 Exercise 1"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q182.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 710)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Does each of these lists of vertices form a path in the following graph? Which paths are simple? Which are circuits? What are the lengths of those that are paths?

![Undirected graph on five vertices with six edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q182-fig1-fallback.png)

a) $a, e, b, c, b$

b) $a, e, a, d, b, c, a$

c) $e, b, a, d, b, e$

d) $c, b, d, a, e, c$

## Hint

Every consecutive pair of vertices must be joined by an edge. A path is simple when it uses no edge twice, and it is a circuit when it starts and ends at the same vertex.

## Solution

The graph has the six edges $\{a, d\}$, $\{a, e\}$, $\{b, c\}$, $\{b, d\}$, $\{b, e\}$ and $\{c, e\}$.

a) $a, e, b, c, b$: all four consecutive pairs ($a e$, $e b$, $b c$, $c b$) are edges, so this is a path of length $4$. It is not a circuit because $a \neq b$. It is not simple because the edge $\{b, c\}$ is used twice, once as $b c$ and once as $c b$.

b) $a, e, a, d, b, c, a$: the first five consecutive pairs are edges, but no edge joins $c$ and $a$. Not a path.

c) $e, b, a, d, b, e$: no edge joins $b$ and $a$. Not a path.

d) $c, b, d, a, e, c$: every consecutive pair is an edge, no edge is repeated, and the path returns to its starting point. This is a simple circuit of length $5$.
