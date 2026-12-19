---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q41"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q41.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 713)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 61"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q40"
has_diagram: true
has_illegible: false
---

## Problem

Use Exercise 61 to show that the graph $G_1$ in Figure 2 is connected whereas the graph $G_2$ in that figure is not connected.

![Figure 2 of Section 10.4: the graphs G1 and G2](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q41-fig1.svg)

## Hint

By Exercise 61, a graph with $n$ vertices is connected exactly when every off-diagonal entry of $A + A^2 + \cdots + A^{n-1}$ is positive.

## Solution

For $G_1$ (vertices $a, b, c, d, e, f, g$), the centre $c$ is adjacent to $a, b, d, f$, and $f$ is adjacent to $g$, $d$ to $e$, $a$ to $b$. So from $c$ every vertex is reachable in at most two steps, and $G_1$ is connected. Equivalently, all off-diagonal entries of $A + A^2 + \cdots + A^6$ are positive.

For $G_2$ the edges are $a b, a c, d e, e f$, so the graph splits into the components $\{a, b, c\}$ and $\{d, e, f\}$: there is no path from $a$ to $d$, and the $(a, d)$ entry of $A^r$ is $0$ for every $r \ge 1$. By Exercise 61, $G_2$ is not connected.

## Verification Note

The script below builds both adjacency matrices, computes the reachability matrices $A + A^2 + \cdots + A^{n-1}$, and confirms that $G_1$ is connected while $G_2$ is not.
