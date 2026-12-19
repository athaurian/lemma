---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q183"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 2
question_label: "10.4 Exercise 2"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q183.py"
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

![Directed graph on five vertices with arcs a to b, b to a, a to d, d to a, b to e, c to b, e to c and e to d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q183-fig1-fallback.png)

a) $a, b, e, c, b$

b) $a, d, a, d, a$

c) $a, d, b, e, a$

d) $a, b, e, c, b, d, a$

## Hint

In a directed graph each step must follow an arrow. A path is simple when it uses no arc twice, and it is a circuit when it starts and ends at the same vertex.

## Solution

The arcs of the graph are $a \to b$, $b \to a$, $a \to d$, $d \to a$, $b \to e$, $c \to b$, $e \to c$ and $e \to d$.

a) $a, b, e, c, b$: the steps $a \to b$, $b \to e$, $e \to c$ and $c \to b$ all exist and no arc is repeated, so this is a simple path of length $4$. It is not a circuit because it starts at $a$ and ends at $b$.

b) $a, d, a, d, a$: the steps $a \to d$, $d \to a$, $a \to d$ and $d \to a$ all exist, so this is a path of length $4$ and a circuit (it starts and ends at $a$). It is not simple because the arcs $a \to d$ and $d \to a$ are each used twice.

c) $a, d, b, e, a$: $a \to d$ exists, but $d \to b$ does not. Not a path.

d) $a, b, e, c, b, d, a$: the steps $a \to b$, $b \to e$, $e \to c$ and $c \to b$ exist, but $b \to d$ does not. Not a path.
