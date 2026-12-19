---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q036"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 36
question_label: "10.1 Exercise 36"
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

Describe a graph model that can be used to represent all forms of electronic communication between two people in a single graph. What kind of graph is needed?

## Hint

Different media (mail, calls, texts) between the same two people must coexist in one structure, and direction matters.

## Solution

Use a directed multigraph with labeled edges: one vertex per person, and one directed edge from sender to receiver for every communication (e-mail, telephone call, text, chat message, ...), with the edge labeled by the medium (and time). Multiple edges are needed because many communications can occur between the same pair, labels distinguish the forms, and loops are needed if people communicate with themselves. A mixed graph is needed only if some communication is inherently broadcast (undirected), for example a shared group channel.
