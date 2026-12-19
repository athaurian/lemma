---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 22
question_label: "9.6 #22"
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

22. Draw the Hasse diagram for divisibility on the set

a) $\{1, 2, 3, 4, 5, 6\}$

b) $\{3, 5, 7, 11, 13, 16, 17\}$

c) $\{2, 3, 5, 10, 11, 15, 25\}$

d) $\{1, 3, 9, 27, 81, 243\}$

## Hint

In a divisibility poset $a$ is covered by $b$ exactly when $a \mid b$ and $b/a$ is not a proper multiple of an element of the set, that is, when $b = a p$ for a prime $p$ and no element of the set lies strictly between $a$ and $b$.

## Solution

a) Edges of the Hasse diagram: $1$ below $2, 3, 5$, $2$ below $4$ and $6$, and $3$ below $6$. The elements $4, 5, 6$ are maximal.

b) No element divides another, so the Hasse diagram consists of seven isolated vertices $3, 5, 7, 11, 13, 16, 17$.

c) Edges: $5$ below $10, 15, 25$, $2$ below $10$, and $3$ below $15$. The element $11$ is isolated. Maximal elements: $10, 25, 15, 11$.

d) This set is a chain under divisibility, so the Hasse diagram is the chain $1 - 3 - 9 - 27 - 81 - 243$.
