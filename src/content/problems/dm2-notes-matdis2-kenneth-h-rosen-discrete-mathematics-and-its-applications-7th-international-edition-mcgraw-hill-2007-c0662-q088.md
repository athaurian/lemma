---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q088"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 52
question_label: "10.2 Exercise 52"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Let $G$ be a graph with $v$ vertices and $e$ edges. Let $M$ be the maximum degree of the vertices of $G$, and let $m$ be the minimum degree of the vertices of $G$. Show that

a) $2e/v \ge m$.
b) $2e/v \le M$.

## Hint

The average degree is 2e/v and lies between the minimum and the maximum degree.

## Solution

The sum of the degrees is $2e$ and there are $v$ terms, so the average degree is $\bar d = 2e/v$. Since $m \le \deg(w) \le M$ for every vertex $w$, summing over all $v$ vertices gives $vm \le 2e \le vM$, hence $m \le 2e/v \le M$. This proves both (a) and (b).
