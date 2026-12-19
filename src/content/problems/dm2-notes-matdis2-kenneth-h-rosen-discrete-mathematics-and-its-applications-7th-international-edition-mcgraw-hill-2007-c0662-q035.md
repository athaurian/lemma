---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q035"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 35
question_label: "10.1 Exercise 35"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

Describe a discrete structure based on a graph that can be used to model relationships between pairs of individuals in a group, where each individual may either like, dislike, or be neutral about another individual, and the reverse relationship may be different. [Hint: Add structure to a directed graph. Treat separately the edges in opposite directions between vertices representing two individuals.]

## Hint

Use one directed edge per ordered pair with a label in {like, dislike}, and omit the edge for neutral.

## Solution

Use a directed graph with one vertex per individual and, for each ordered pair $(u,v)$ with $u \ne v$, either no edge (if $u$ is neutral about $v$) or a directed edge $u \to v$ labeled like or dislike. Because the reverse attitude may differ, the edges $u \to v$ and $v \to u$ are treated separately and may carry different labels (or one may be absent). The result is a labeled directed graph, possibly with two opposite labeled edges between a pair.
