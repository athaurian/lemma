---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q053"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 17
question_label: "10.2 Exercise 17"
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
has_diagram: false
---

## Problem

What do the in-degree and the out-degree of a vertex in a directed graph modeling a round-robin tournament represent?

## Hint

An arc points from the winner to the loser.

## Solution

The out-degree of a team's vertex is its number of wins, and the in-degree is its number of losses (a round-robin tournament has no ties). Since every team plays every other team once, in-degree + out-degree $= n-1$ for a tournament with $n$ teams.
