---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: figure
    label: "Figure 1 (Section 10.2)"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 700
has_diagram: true
has_illegible: false
---

## Problem

Find the number of paths between $c$ and $d$ in the graph in Figure 1 of length

a) 2.

b) 3.

c) 4.

d) 5.

e) 6.

f) 7.

![The simple graph of Figure 1, Section 10.2: vertices a, b, c above d, e, f, with edges a-b, b-c, d-e, e-f, a-d, b-e, c-f, d-c, a-e, b-f](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q05-fig1.svg)

## Hint

By Theorem 2, the answer for length $n$ is the $(c, d)$ entry of $A^n$, where $A$ is the adjacency matrix of the graph.

## Solution

With vertices ordered $a, b, c, d, e, f$, the adjacency matrix is
$$
A = \begin{pmatrix}
0 & 1 & 0 & 1 & 1 & 0 \\
1 & 0 & 1 & 0 & 1 & 1 \\
0 & 1 & 0 & 1 & 0 & 1 \\
1 & 0 & 1 & 0 & 1 & 0 \\
1 & 1 & 0 & 1 & 0 & 1 \\
0 & 1 & 1 & 0 & 1 & 0
\end{pmatrix}.
$$
Theorem 2 then gives the number of paths of length $n$ from $c$ to $d$ as $(A^n)_{cd}$. Computing successive powers (verified by the script below),
$$(A^2)_{cd} = 0,\ (A^3)_{cd} = 8,\ (A^4)_{cd} = 10,\ (A^5)_{cd} = 73,\ (A^6)_{cd} = 160,\ (A^7)_{cd} = 739.$$
So the answers are a) $\boxed{0}$, b) $\boxed{8}$, c) $\boxed{10}$, d) $\boxed{73}$, e) $\boxed{160}$, f) $\boxed{739}$.
