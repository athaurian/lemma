---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q109"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 73
question_label: "10.2 Exercise 73"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Show that every pair of processors in a mesh network of $n = m^2$ processors can communicate using $O(\sqrt{n}) = O(m)$ hops between directly connected processors.

## Hint

Route along rows and columns: the Manhattan distance in an m × m grid is at most 2(m − 1).

## Solution

In the $m \times m$ mesh, a message from $P(i,j)$ to $P(i',j')$ can travel first along the row to column $j'$ and then along the column to row $i'$, using at most $|i-i'| + |j-j'| \le 2(m-1)$ hops. Since $m = \sqrt{n}$, this is $O(\sqrt{n}) = O(m)$ hops. (The O bound is what matters: a path of at most $2m$ edges exists between any two processors.)
