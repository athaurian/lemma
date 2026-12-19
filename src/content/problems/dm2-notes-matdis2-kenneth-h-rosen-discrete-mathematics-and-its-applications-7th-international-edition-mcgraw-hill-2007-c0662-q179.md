---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q179"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 70
question_label: "10.3 Exercise 70"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

How much storage is needed to represent a simple graph with $n$ vertices and $m$ edges using

a) adjacency lists?
b) an adjacency matrix?
c) an incidence matrix?

## Hint

Count how many entries each data structure stores.

## Solution

a) Adjacency lists: $n$ list headers plus $2m$ entries, one for each endpoint of each edge, so $\Theta(n + m)$ space.

b) Adjacency matrix: $n^{2}$ entries (one bit each for a simple graph), so $\Theta(n^{2})$ space.

c) Incidence matrix: $n$ rows and $m$ columns, so $nm$ entries, that is $\Theta(nm)$ space.
