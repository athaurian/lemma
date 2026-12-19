---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q096"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 60
question_label: "10.2 Exercise 60"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q096.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

If $G$ is a simple graph with 15 edges and $\overline{G}$ has 13 edges, how many vertices does $G$ have?

## Hint

An edge belongs to exactly one of G and its complement, so the two edge counts add up to C(v,2).

## Solution

Every pair of vertices is an edge of exactly one of $G$ and $\overline{G}$, so $\binom{v}{2} = 15+13 = 28$, giving $v(v-1) = 56$ and $v = 8$.
