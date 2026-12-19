---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q002"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 2
question_label: "10.1 Exercise 2"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 670)"
rubric_files: []
has_diagram: false
---

## Problem

What kind of graph (from Table 1) can be used to model a highway system between major cities where

a) there is an edge between the vertices representing cities if there is an interstate highway between them?
b) there is an edge between vertices representing cities for each interstate highway between them?
c) there is an edge between vertices representing cities for each interstate highway between them, and there is a loop at the vertex representing a city if there is an interstate highway that circles this city?

## Hint

Two-way highways mean undirected edges. Decide separately whether parallel highways need separate edges and whether a circling highway is a loop.

## Solution

a) A simple graph: at most one undirected edge per pair of cities, no loops (each pair of cities is joined by at most one edge in this model).

b) A multigraph: several interstate highways can run between the same pair of cities, so parallel edges are allowed, but there are no loops.

c) A pseudograph: parallel edges model multiple highways between two cities, and the beltway around a city is a loop at that city's vertex.
