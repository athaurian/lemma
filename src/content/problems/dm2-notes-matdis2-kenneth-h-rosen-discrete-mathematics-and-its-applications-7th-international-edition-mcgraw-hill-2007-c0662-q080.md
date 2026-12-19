---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q080"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 44
question_label: "10.2 Exercise 44"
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

Suppose that $d_1, d_2, \dots, d_n$ is a graphic sequence. Show that there is a simple graph with vertices $v_1, v_2, \dots, v_n$ such that $\deg(v_i) = d_i$ for $i = 1, 2, \dots, n$ and $v_1$ is adjacent to $v_2, \dots, v_{d_1+1}$.

## Hint

Take a realization of the sequence and perform edge switches to make v1 adjacent to the highest-degree vertices.

## Solution

Assume $d_1 \ge d_2 \ge \dots \ge d_n$ and choose a simple graph $G$ realizing the sequence with $\deg(v_i) = d_i$ for which $v_1$ is adjacent to as many of $v_2,\dots,v_{d_1+1}$ as possible. Suppose $v_1$ is not adjacent to $v_j$ with $j \le d_1+1$. Since $\deg(v_1) = d_1$, $v_1$ has a neighbor $v_s$ with $s > d_1+1$. Because $d_j \ge d_s$ and $v_j$ is not adjacent to $v_1$ (while $v_s$ is), $v_j$ has a neighbor $v_t$ that is not a neighbor of $v_s$ (count: $v_j$ has at least as many neighbors as $v_s$, one of which, $v_1$, is not a neighbor of $v_j$... more precisely, $N(v_s) \setminus \{v_1\}$ has $d_s - 1$ vertices and $N(v_j)$ has $d_j \ge d_s$ vertices, so some $v_t \in N(v_j) \setminus N(v_s)$ with $v_t \ne v_1$). Replace edges $\{v_1,v_s\}$ and $\{v_j,v_t\}$ by $\{v_1,v_j\}$ and $\{v_s,v_t\}$. Degrees are unchanged, the graph stays simple, and $v_1$ is adjacent to one more of $v_2,\dots,v_{d_1+1}$, a contradiction. Hence $v_1$ is adjacent to exactly $v_2,\dots,v_{d_1+1}$.
