---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q021"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 21
question_label: "10.1 Exercise 21"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

In a round-robin tournament the Tigers beat the Blue Jays, the Tigers beat the Cardinals, the Tigers beat the Orioles, the Blue Jays beat the Cardinals, the Blue Jays beat the Orioles, and the Cardinals beat the Orioles. Model this outcome with a directed graph.

## Hint

A directed edge points from the winner to the loser.

## Solution

Vertices $T$ (Tigers), $B$ (Blue Jays), $C$ (Cardinals), $O$ (Orioles). Directed edges: $T \to B$, $T \to C$, $T \to O$, $B \to C$, $B \to O$, $C \to O$. The graph is a transitive tournament: $T$ beats everyone, $B$ beats the two below it, $C$ beats $O$, and $O$ beats nobody.
