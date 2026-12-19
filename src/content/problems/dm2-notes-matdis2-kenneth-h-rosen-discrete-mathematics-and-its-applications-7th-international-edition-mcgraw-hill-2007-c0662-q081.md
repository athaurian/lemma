---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q081"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 45
question_label: "10.2 Exercise 45"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Show that a sequence $d_1, d_2, \dots, d_n$ of nonnegative integers in nonincreasing order is a graphic sequence if and only if the sequence obtained by reordering the terms of the sequence $d_2 - 1, \dots, d_{d_1+1} - 1, d_{d_1+2}, \dots, d_n$ so that the terms are in nonincreasing order is a graphic sequence.

## Hint

One direction adds a vertex adjacent to the first d1 vertices; the other uses the previous exercise to remove such a vertex.

## Solution

Let $S' = (d_2-1,\dots,d_{d_1+1}-1,d_{d_1+2},\dots,d_n)$ reordered nonincreasingly.

($\Leftarrow$) If $S'$ is graphic, take a simple graph realizing it and add a new vertex $v_1$ adjacent to the vertices of degrees $d_2,\dots,d_{d_1+1}$ (that is, the $d_1$ vertices corresponding to the decremented terms). The resulting graph has degree sequence $d_1,\dots,d_n$.

($\Rightarrow$) If $S$ is graphic, Exercise 44 gives a realization with $v_1$ adjacent to $v_2,\dots,v_{d_1+1}$. Deleting $v_1$ leaves a simple graph with degree sequence exactly $S'$.

This is the Havel–Hakimi criterion.
