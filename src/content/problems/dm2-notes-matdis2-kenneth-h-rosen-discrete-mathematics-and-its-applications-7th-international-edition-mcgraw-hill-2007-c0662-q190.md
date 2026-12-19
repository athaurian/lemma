---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q190"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 9
question_label: "10.4 Exercise 9"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 710)"
rubric_files: []
has_diagram: false
---
## Problem

Explain why in the collaboration graph of mathematicians (see Example 3 in Section 10.1) a vertex representing a mathematician is in the same connected component as the vertex representing Paul Erdős if and only if that mathematician has a finite Erdős number.

## Hint

A mathematician has Erdős number $n$ exactly when a path of length $n$ to Erdős exists in the collaboration graph.

## Solution

Erdős has Erdős number $0$, and a mathematician who coauthored a paper with someone of Erdős number $n$ has Erdős number $n + 1$ (taking the least such value). Hence a mathematician has Erdős number $n$ exactly when the collaboration graph contains a path of length $n$ from that mathematician to Erdős.

If the Erdős number is finite, such a path exists, so the two vertices lie in the same connected component. Conversely, if the two vertices lie in the same component, a path joins them, and the length of a shortest such path is a finite number, which is precisely the Erdős number. Therefore a mathematician shares a component with Erdős exactly when the Erdős number is finite.
