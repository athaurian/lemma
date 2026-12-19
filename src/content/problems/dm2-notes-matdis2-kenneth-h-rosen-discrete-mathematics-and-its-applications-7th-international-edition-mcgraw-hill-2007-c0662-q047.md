---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q047"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 11
question_label: "10.2 Exercise 11"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 686)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

Construct the underlying undirected graph for the graph with directed edges in Figure 2.

![Directed graph G from Figure 2 of Section 10.2](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q047-fig1-fallback.png)

## Hint

Keep the vertices and replace each directed edge by an undirected edge, ignoring the arrowheads only.

## Solution

The underlying undirected graph has the same vertices $a,b,c,d,e,f$ and one undirected edge per directed edge ($12$ in all): loops at $a$, $c$ and $e$; two edges between $a$ and $e$ (the arcs in the two directions); two edges between $d$ and $e$; and single edges $\{a,c\}$, $\{a,b\}$, $\{b,c\}$, $\{b,d\}$, $\{c,d\}$. Vertex $f$ is isolated. Degrees: $a=6$, $b=3$, $c=5$, $d=4$, $e=6$, $f=0$.
