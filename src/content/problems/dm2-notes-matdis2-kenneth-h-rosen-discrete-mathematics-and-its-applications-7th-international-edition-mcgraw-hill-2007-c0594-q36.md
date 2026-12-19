---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q36"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 36
question_label: "Exercise 36"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 34"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q34"
---

## Problem

Find

a) $R_1 \circ R_1$.
b) $R_1 \circ R_2$.
c) $R_1 \circ R_3$.
d) $R_1 \circ R_4$.
e) $R_1 \circ R_5$.
f) $R_1 \circ R_6$.
g) $R_2 \circ R_3$.
h) $R_3 \circ R_3$.

## Hint

$(a,c) \in R_i \circ R_j$ means there is a real $b$ with $(a,b) \in R_j$ and $(b,c) \in R_i$. Ask whether the middle value $b$ can always be chosen.

## Solution

With $R_1$: $a > b$, $R_2$: $a \ge b$, $R_3$: $a < b$, $R_4$: $a \le b$, $R_5$: $a = b$, $R_6$: $a \ne b$:

a) $a > b$ and $b > c$ iff $a > c$: $R_1$.
b) $a \ge b$ and $b > c$ iff $a > c$: $R_1$ (if $a > c$, choose $b$ with $a \ge b > c$).
c) $a < b$ and $b > c$: for any $a, c$ choose $b > \max(a,c)$, so this is all of $\mathbb{R}^2$.
d) $a \le b$ and $b > c$: again choose $b > \max(a,c)$, so all of $\mathbb{R}^2$.
e) $a = b$ and $b > c$ iff $a > c$: $R_1$.
f) $a \ne b$ and $b > c$: for any $a, c$ choose $b > \max(a,c)$ with $b \ne a$, so all of $\mathbb{R}^2$.
g) $a < b$ and $b \ge c$: choose $b > \max(a,c)$, so all of $\mathbb{R}^2$.
h) $a < b$ and $b < c$ iff $a < c$: $R_3$.