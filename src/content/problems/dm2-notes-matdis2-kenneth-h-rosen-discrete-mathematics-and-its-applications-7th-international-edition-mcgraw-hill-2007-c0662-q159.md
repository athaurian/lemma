---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q159"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 50
question_label: "10.3 Exercise 50"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

Show that this graph is self-complementary.

![The graph for Exercise 50 with vertices a, b, c, d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q159-fig1-fallback.png)

## Hint

The graph is the path $d - a - b - c$. Find its complement and compare.

## Solution

The graph $G$ has vertices $a,b,c,d$ and edges $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, so it is the path $d - a - b - c$ on four vertices. Its complement has the three edges $\{a,c\}$, $\{b,d\}$, $\{c,d\}$, which form the path $a - c - d - b$. Both $G$ and $\overline{G}$ are paths on four vertices, so they are isomorphic and the graph is self-complementary. An explicit isomorphism $G \to \overline{G}$ is $d \mapsto a$, $a \mapsto c$, $b \mapsto d$, $c \mapsto b$.
