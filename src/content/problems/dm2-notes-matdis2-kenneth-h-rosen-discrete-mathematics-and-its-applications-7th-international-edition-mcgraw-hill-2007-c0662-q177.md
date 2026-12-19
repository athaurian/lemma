---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q177"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 68
question_label: "10.3 Exercise 68"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q177.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

How many nonisomorphic directed simple graphs are there with $n$ vertices, when $n$ is

a) $2$?
b) $3$?
c) $4$?

## Hint

Count directed graphs up to relabeling of vertices, for instance by Burnside's lemma or by case analysis.

## Solution

a) $n = 2$: no arc, one arc, or two arcs (one in each direction), so $3$ graphs.

b) $n = 3$: there are $2^{6} = 64$ directed graphs on a fixed vertex set, and grouping them into isomorphism classes gives $16$ classes.

c) $n = 4$: similarly there are $2^{12} = 4096$ directed graphs on four labelled vertices, and they fall into $218$ isomorphism classes.

So the answers are $3$, $16$ and $218$.
