---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q016"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 16
question_label: "10.1 Exercise 16"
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
has_diagram: false
---

## Problem

Draw the acquaintanceship graph that represents that Tom and Patricia, Tom and Hope, Tom and Sandy, Tom and Amy, Tom and Marika, Jeff and Patricia, Jeff and Mary, Patricia and Hope, Amy and Hope, and Amy and Marika know each other, but none of the other pairs of people listed know each other.

## Hint

One vertex per person, one undirected edge per listed pair, and no edge for any unlisted pair.

## Solution

The vertices are Tom, Patricia, Hope, Sandy, Amy, Marika, Jeff and Mary. The edges are $\{$Tom,Patricia$\}$, $\{$Tom,Hope$\}$, $\{$Tom,Sandy$\}$, $\{$Tom,Amy$\}$, $\{$Tom,Marika$\}$, $\{$Jeff,Patricia$\}$, $\{$Jeff,Mary$\}$, $\{$Patricia,Hope$\}$, $\{$Amy,Hope$\}$ and $\{$Amy,Marika$\}$. The graph is simple (no loops and no repeated pairs). It is connected: every person is linked to Tom through at most two edges, except Mary who is linked through Jeff and Patricia.
