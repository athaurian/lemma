---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q059"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 23
question_label: "10.2 Exercise 23"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 21–25 determine whether the graph is bipartite. You may find it useful to apply Theorem 4 and answer the question by determining whether it is possible to assign either red or blue to each vertex so that no two adjacent vertices are assigned the same color.

![Graph for Exercise 23: six vertices a to f with crossing edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q059-fig1-fallback.png)

## Hint

Look for a triangle.

## Solution

Not bipartite. The vertices $b$, $c$ and $f$ are pairwise adjacent ($\{b,c\}$, $\{b,f\}$ and $\{c,f\}$ are edges), so they form a triangle. A triangle cannot be 2-colored, and any bipartite graph contains no odd cycle.
