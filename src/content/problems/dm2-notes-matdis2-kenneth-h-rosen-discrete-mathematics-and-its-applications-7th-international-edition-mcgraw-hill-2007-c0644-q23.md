---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 23
question_label: "9.6 #23"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Draw the Hasse diagram for divisibility on the set

a) $\{1, 2, 3, 4, 5, 6, 7, 8\}$

b) $\{1, 2, 3, 5, 7, 11, 13\}$

c) $\{1, 2, 3, 6, 12, 24, 36, 48\}$

d) $\{1, 2, 4, 8, 16, 32, 64\}$

## Hint

Join $a$ upward to each $b$ of the set such that $a \mid b$ and no element of the set lies strictly between $a$ and $b$.

## Solution

a) Edges: $1$ below $2, 3, 5, 7$, $2$ below $4$ and $6$, $4$ below $8$, and $3$ below $6$.

b) Edges: $1$ below each of $2, 3, 5, 7, 11, 13$. No two odd primes divide one another.

c) Edges: $1$ below $2$ and $3$, $2$ and $3$ below $6$, $6$ below $12$, $12$ below $24$ and $36$, and $24$ below $48$. In particular $36$ is maximal and $48$ is maximal.

d) A chain, so the Hasse diagram is $1 - 2 - 4 - 8 - 16 - 32 - 64$.
