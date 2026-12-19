---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q40"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 61
question_label: "61"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Explain how Theorem 2 can be used to determine whether a graph is connected.

## Hint

A graph with $n$ vertices is connected exactly when, for every pair of distinct vertices, some power $A^r$, $1 \le r \le n-1$, has a positive entry.

## Solution

By Theorem 2, $(A^r)_{ij}$ is the number of paths of length $r$ from $v_i$ to $v_j$. Hence $v_i$ and $v_j$ lie in the same component if and only if $(A^r)_{ij} > 0$ for some $r \ge 1$. It suffices to check $r = 1, \ldots, n-1$, because a shortest path between two vertices is simple and uses at most $n-1$ edges.

So $G$ with $n$ vertices is connected if and only if every off-diagonal entry of $A + A^2 + \cdots + A^{n-1}$ is positive (equivalently, every off-diagonal entry of $(I + A)^{n-1}$ is positive).
