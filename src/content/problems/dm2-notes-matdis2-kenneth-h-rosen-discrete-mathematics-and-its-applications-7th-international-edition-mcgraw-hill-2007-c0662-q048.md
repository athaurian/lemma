---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q048"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 12
question_label: "10.2 Exercise 12"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 686)"
rubric_files: []
has_diagram: false
---

## Problem

What does the degree of a vertex represent in the acquaintanceship graph, where vertices represent all the people in the world? What does the neighborhood a vertex in this graph represent? What do isolated and pendant vertices in this graph represent? In one study it was estimated that the average degree of a vertex in this graph is 1000. What does this mean in terms of the model?

## Hint

An edge means two people know each other, so count edges at a vertex.

## Solution

The degree of a vertex is the number of people that person is acquainted with. The neighborhood $N(v)$ is the set of all acquaintances of $v$. An isolated vertex represents a person who knows nobody, and a pendant vertex a person who knows exactly one other person. An average degree of $1000$ means that a typical person knows about $1000$ people, so the graph has roughly $1000\cdot|V|/2$ edges (about $500$ per person) when $|V|$ is the number of people.
