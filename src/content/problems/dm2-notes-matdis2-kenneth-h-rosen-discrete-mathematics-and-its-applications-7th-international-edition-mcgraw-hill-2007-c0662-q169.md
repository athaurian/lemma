---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q169"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 60
question_label: "10.3 Exercise 60"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Define isomorphism of directed graphs.

## Hint

A directed graph keeps an orientation on each edge, so the bijection must preserve ordered pairs.

## Solution

Let $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ be directed graphs, possibly with loops and multiple arcs. An isomorphism from $G_1$ to $G_2$ is a bijection $f: V_1 \to V_2$ such that, for every ordered pair $(u,v)$ of vertices of $V_1$, the number of arcs from $u$ to $v$ in $G_1$ equals the number of arcs from $f(u)$ to $f(v)$ in $G_2$. For simple directed graphs this says $(u,v) \in E_1$ if and only if $(f(u), f(v)) \in E_2$. $G_1$ and $G_2$ are isomorphic when such a bijection exists.
