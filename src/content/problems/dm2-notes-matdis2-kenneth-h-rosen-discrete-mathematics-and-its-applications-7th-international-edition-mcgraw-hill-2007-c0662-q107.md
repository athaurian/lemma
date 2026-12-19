---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q107"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 71
question_label: "10.2 Exercise 71"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Draw the mesh network for interconnecting nine parallel processors.

## Hint

A mesh with n = m² processors is an m × m grid; here 9 = 3².

## Solution

For $n = 9 = 3^2$ arrange the nine processors $P(i,j)$ ($0 \le i,j \le 2$) in a $3 \times 3$ grid and join each processor to its immediate horizontal and vertical neighbors: $P(i,j)$ is joined to $P(i \pm 1, j)$ and $P(i, j \pm 1)$ whenever those lie in the grid. The corner processors have degree 2, the edge processors degree 3, and the center degree 4. The resulting graph has $12$ edges: $3$ rows with $2$ edges each and $3$ columns with $2$ edges each.
