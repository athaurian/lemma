---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q134"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 25
question_label: "10.3 Exercise 25"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 697)"
rubric_files: []
has_diagram: false
---

## Problem

Is every zero–one square matrix that is symmetric and has zeros on the diagonal the adjacency matrix of a simple graph?

## Hint

Try to build the graph directly from such a matrix.

## Solution

Yes. Given an $n \times n$ matrix $A$ with entries in $\{0,1\}$, symmetric and with zero diagonal, take vertices $1, \dots, n$ and join $i$ and $j$ by an edge exactly when $a_{ij} = 1$. Symmetry makes the edge well defined (it is the same from $i$ to $j$ and from $j$ to $i$), the zero diagonal rules out loops, and entries in $\{0,1\}$ rule out multiple edges, so the result is a simple graph whose adjacency matrix is $A$.
