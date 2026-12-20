---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: figure
    label: "Exercise 2 (Section 10.2)"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 710
has_diagram: true
has_illegible: false
---

## Problem

Find the number of paths from $a$ to $e$ in the directed graph in Exercise 2 of length

a) 2.

b) 3.

c) 4.

d) 5.

e) 6.

f) 7.

![Directed graph of Exercise 2, Section 10.2: a and b joined in both directions, a and d joined in both directions, and edges c to b, b to e, e to c, e to d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q06-fig1.svg)

## Hint

Count walks in a digraph with powers of its adjacency matrix: the answer for length $n$ is $(A^n)_{ae}$.

## Solution

Order the vertices $a, b, c, d, e$. The adjacency matrix of the digraph is
$$
A = \begin{pmatrix}
0 & 1 & 0 & 1 & 0 \\
1 & 0 & 0 & 0 & 1 \\
0 & 1 & 0 & 0 & 0 \\
1 & 0 & 0 & 0 & 0 \\
0 & 0 & 1 & 1 & 0
\end{pmatrix}.
$$
Successive powers give $(A^n)_{ae}$ for $n = 2, \ldots, 7$ (verified by the script below):
$$1,\ 0,\ 2,\ 1,\ 5,\ 3.$$
So the answers are a) $\boxed{1}$, b) $\boxed{0}$, c) $\boxed{2}$, d) $\boxed{1}$, e) $\boxed{5}$, f) $\boxed{3}$.
