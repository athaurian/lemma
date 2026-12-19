---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q069"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 33
question_label: "10.2 Exercise 33"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q037"
has_diagram: false
---

## Problem

For the graph $G$ in Exercise 1 find

a) the subgraph induced by the vertices $a$, $b$, $c$, and $f$.
b) the new graph $G_1$ obtained from $G$ by contracting the edge connecting $b$ and $f$.

## Hint

For the induced subgraph keep exactly the edges of G with both endpoints in the set; contracting b and f merges them into one vertex w.

## Solution

Exercise 1's graph has edges $\{a,b\},\{a,f\},\{b,c\},\{b,e\},\{b,f\},\{e,f\}$.

a) The induced subgraph on $\{a,b,c,f\}$ keeps the edges with both ends in this set: $\{a,b\}$, $\{a,f\}$, $\{b,c\}$, $\{b,f\}$ (four edges).

b) Contracting $\{b,f\}$ merges $b$ and $f$ into a vertex $w$. The edges $\{a,b\}$ and $\{a,f\}$ both become edges between $a$ and $w$ (two parallel edges), the edges $\{b,e\}$ and $\{f,e\}$ both become edges between $w$ and $e$ (two parallel edges), and $\{b,c\}$ becomes $\{w,c\}$. The vertex $d$ stays isolated. So $G_1$ has vertices $a,c,d,e,w$ and five edges: two $a$–$w$, two $w$–$e$, one $w$–$c$.
