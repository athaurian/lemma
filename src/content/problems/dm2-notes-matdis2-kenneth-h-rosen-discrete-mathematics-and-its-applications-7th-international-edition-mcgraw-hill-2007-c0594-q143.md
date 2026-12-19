---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q143"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 143
question_label: "Exercise 16"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Figure redrawn from the PDF vector drawing data and text labels (monochrome raster fallback), since the page coordinate systems of the layout and render tools disagree."
---

## Problem

Determine whether these sequences of vertices are paths in this directed graph.

![Directed graph with vertices a, b, c, d, e](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q143-fig1-fallback.png)

a) $a, b, c, e$
b) $b, e, c, b, e$
c) $a, a, b, e, d, e$
d) $b, c, e, d, a, a, b$
e) $b, c, c, b, e, d, e, d$
f) $a, a, b, b, c, c, b, e, d$

## Hint

A sequence is a path when every consecutive pair is an edge of the graph, so first read off the edge set.

## Solution

Reading the edges from the figure: $a \to a$, $a \to b$, $a \to d$, $a \to e$, $b \to c$, $b \to e$, $c \to b$, $c \to e$, $d \to e$, $e \to d$, $e \to e$.

a) $a, b, c, e$: $a \to b$, $b \to c$, $c \to e$ are all edges, so it is a path.

b) $b, e, c, b, e$: not a path, since $e \to c$ is not an edge.

c) $a, a, b, e, d, e$: $a \to a$, $a \to b$, $b \to e$, $e \to d$, $d \to e$ are all edges, so it is a path.

d) $b, c, e, d, a, a, b$: not a path, since $d \to a$ is not an edge.

e) $b, c, c, b, e, d, e, d$: not a path, since $c \to c$ is not an edge.

f) $a, a, b, b, c, c, b, e, d$: not a path, since $b \to b$ is not an edge.