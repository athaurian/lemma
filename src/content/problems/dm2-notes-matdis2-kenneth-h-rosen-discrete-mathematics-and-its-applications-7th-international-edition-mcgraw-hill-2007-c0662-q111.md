---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q111"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 2
question_label: "10.3 Exercise 2"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 696)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 1–4 use an adjacency list to represent the given graph.

**2.**

![Graph for Exercise 2](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q111-fig1-fallback.png)

## Hint

List every vertex once and write next to it all vertices joined to it by an edge.

## Solution

The edges are $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, $\{b,d\}$, $\{b,e\}$, $\{c,d\}$ and $\{c,e\}$. The adjacency list is

- $a$: $b$, $d$
- $b$: $a$, $c$, $d$, $e$
- $c$: $b$, $d$, $e$
- $d$: $a$, $b$, $c$
- $e$: $b$, $c$
