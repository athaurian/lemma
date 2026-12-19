---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q191"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 10
question_label: "10.4 Exercise 10"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 710)"
rubric_files: []
has_diagram: false
---
## Problem

In the Hollywood graph (see Example 3 in Section 10.1), when is the vertex representing an actor in the same connected component as the vertex representing Kevin Bacon?

## Hint

In the Hollywood graph the vertices are actors, and two actors are adjacent when they appeared in a film together.

## Solution

Two actors lie in the same component exactly when a chain of shared films connects them. So the vertex of an actor is in Bacon's component exactly when the actor has a finite Bacon number, that is, when a sequence of actors leads from that actor to Kevin Bacon with consecutive actors appearing in the same film. An infinite Bacon number means no such chain exists, and then the two vertices lie in different components.
