---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q092"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 56
question_label: "10.2 Exercise 56"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 56–58 find the union of the given pair of simple graphs. (Assume edges with the same endpoints are the same.)

![Pair of graphs for Exercise 56: a hexagon and a triangle](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q092-fig1-fallback.png)

## Hint

The union keeps every vertex of either graph and every edge of either graph, with duplicate edges identified.

## Solution

The first graph is the hexagon $a-b-c-d-e-f-a$, and the second is the triangle on $f,b,d$. Their union has vertices $a,b,c,d,e,f$ and edges $\{a,b\},\{b,c\},\{c,d\},\{d,e\},\{e,f\},\{f,a\}$ together with $\{f,b\},\{b,d\},\{d,f\}$: the hexagon plus the three chords $fb$, $bd$, $df$.
