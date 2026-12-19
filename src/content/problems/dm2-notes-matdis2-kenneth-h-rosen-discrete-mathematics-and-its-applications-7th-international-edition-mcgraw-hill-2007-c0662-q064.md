---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q064"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 28
question_label: "10.2 Exercise 28"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a new company has five employees: Zamora, Agraharam, Smith, Chou, and Macintyre. Each employee will assume one of six responsiblities: planning, publicity, sales, marketing, development, and industry relations. Each employee is capable of doing one or more of these jobs: Zamora could do planning, sales, marketing, or industry relations; Agraharam could do planning or development; Smith could do publicity, sales, or industry relations; Chou could do planning, sales, or industry relations; and Macintyre could do planning, publicity, sales, or industry relations.

a) Model the capabilities of these employees using a bipartite graph.
b) Find an assignment of responsibilites such that each employee is assigned one responsibility.

## Hint

Assign the most constrained employees first: Agraharam can only do planning or development, and marketing is available only to Zamora.

## Solution

a) Bipartite graph with employees on one side and the six responsibilities on the other. Edges: Zamora–planning, Zamora–sales, Zamora–marketing, Zamora–industry relations; Agraharam–planning, Agraharam–development; Smith–publicity, Smith–sales, Smith–industry relations; Chou–planning, Chou–sales, Chou–industry relations; Macintyre–planning, Macintyre–publicity, Macintyre–sales, Macintyre–industry relations.

b) For example: Agraharam–development, Zamora–marketing, Smith–publicity, Chou–planning, Macintyre–sales. Each employee gets one responsibility and all are distinct.
