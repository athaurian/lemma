---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q37"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 58
question_label: "58"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 27"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q06"
has_diagram: false
has_illegible: false
---

## Problem

Use Theorem 2 to find the length of the shortest path from $a$ to $c$ in the directed graph in Exercise 2.

## Hint

In the digraph of Exercise 2 (shown with Exercise 27), compute $A, A^2, A^3, \ldots$ and look at the $(a, c)$ entry.

## Solution

Using the adjacency matrix $A$ of the digraph from Exercise 27,
$$
A = \begin{pmatrix}
0 & 1 & 0 & 1 & 0 \\
1 & 0 & 0 & 0 & 1 \\
0 & 1 & 0 & 0 & 0 \\
1 & 0 & 0 & 0 & 0 \\
0 & 0 & 1 & 1 & 0
\end{pmatrix},
$$
we have $(A)_{ac} = 0$, $(A^2)_{ac} = 0$ (no walk of length 2 from $a$ to $c$), and $(A^3)_{ac} > 0$: for instance the walk $a \to b \to e \to c$ has length 3. Hence the shortest path has length $\boxed{3}$.
