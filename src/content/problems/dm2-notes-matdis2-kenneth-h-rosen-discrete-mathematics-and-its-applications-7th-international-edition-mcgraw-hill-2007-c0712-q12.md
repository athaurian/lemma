---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 31–33 find all the cut vertices of the given graph.

![Graph of Exercise 33: a path a-b-c, with d pendant at c and with e attached to c. Vertex e is joined to f, g and i, and i is joined to h](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q12-fig1.svg)

## Hint

Delete each vertex in turn and check whether the rest stays in one piece. Pendant vertices are never cut vertices.

## Solution

The edges are $a b$, $b c$, $c d$, $c e$, $e g$, $f g$, $f e$, $e i$, $i h$.

- $b$: deleting $b$ isolates $a$, so $b$ is a cut vertex.
- $c$: deleting $c$ isolates $d$, so $c$ is a cut vertex.
- $e$: deleting $e$ separates $\{f, g\}$ from $\{c, d, a, b\}$ and from $\{i, h\}$, so $e$ is a cut vertex.
- $i$: deleting $i$ isolates $h$, so $i$ is a cut vertex.
- $a, d, h$ are pendant (not cut vertices). Deleting $f$ leaves $g$ attached to $e$, and deleting $g$ leaves $f$ attached to $e$, so the graph stays connected.

So the cut vertices are $\boxed{b, c, e, i}$.
