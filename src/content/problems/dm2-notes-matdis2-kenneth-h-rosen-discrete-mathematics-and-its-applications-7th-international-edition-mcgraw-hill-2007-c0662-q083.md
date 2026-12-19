---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q083"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 47
question_label: "10.2 Exercise 47"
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

Show that every nonincreasing sequence of nonnegative integers with an even sum of its terms is the degree sequence of a pseudograph, that is, an undirected graph where loops are allowed. [Hint: Construct such a graph by first adding as many loops as possible at each vertex. Then add additional edges connecting vertices of odd degree. Explain why this construction works.]

## Hint

A loop adds 2 to the degree of its vertex, so loops fix the even part of each degree; the remaining odd degrees come in pairs because the sum is even.

## Solution

Let $d_1,\dots,d_n$ be nonnegative with even sum. Give vertex $v_i$ exactly $\lfloor d_i/2 \rfloor$ loops: this contributes $2\lfloor d_i/2 \rfloor$ to its degree, leaving $r_i = d_i \bmod 2 \in \{0,1\}$. The number of vertices with $r_i = 1$ is even, because $\sum r_i \equiv \sum d_i \equiv 0 \pmod 2$. Pair up the odd vertices arbitrarily and add one ordinary edge for each pair. Every vertex now has its prescribed degree, and the resulting pseudograph (loops allowed) realizes the sequence.
