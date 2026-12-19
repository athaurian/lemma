---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q032"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 32
question_label: "10.1 Exercise 32"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

Which statements must be executed before $S_6$ is executed? (Use the precedence graph in Figure 10.)

![Precedence graph from Figure 10 for statements S1 to S6](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q032-fig1-fallback.png)

## Hint

The statements that must precede S6 are exactly those from which S6 is reachable in the precedence graph.

## Solution

In Figure 10 the edges entering $S_6$ come from $S_1$, $S_3$ and $S_4$. Before $S_3$ the graph requires $S_1$, and before $S_4$ it requires $S_1$ and $S_2$. Taking all predecessors, the statements that must be executed before $S_6$ are **$S_1$, $S_2$, $S_3$ and $S_4$**. ($S_5$ need not precede $S_6$.)
