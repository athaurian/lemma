---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q37"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 37
question_label: "Exercise 37"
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

a) $R_2 \circ R_1$.
b) $R_2 \circ R_2$.
c) $R_3 \circ R_1$.
d) $R_4 \circ R_1$.
e) $R_3 \circ R_3$.
f) $R_5 \circ R_3$.
g) $R_4 \circ R_6$.
h) $R_6 \circ R_6$.

## Hint

Same method as in Exercise 36: a middle real $b$ must satisfy two inequalities at once.

## Solution

With $R_1$: $a > b$, $R_2$: $a \ge b$, $R_3$: $a < b$, $R_4$: $a \le b$, $R_5$: $a = b$, $R_6$: $a \ne b$:

a) $a > b$ and $b \ge c$ iff $a > c$: $R_1$.
b) $R_2 \circ R_2 = R_2$, since $\ge$ is transitive and $a \ge b \ge c$ can be arranged whenever $a \ge c$.
c) $a > b$ and $b < c$: always possible (choose $b < \min(a,c)$), so all of $\mathbb{R}^2$.
d) $a > b$ and $b \le c$: always possible (choose $b < \min(a, c+1)$), so all of $\mathbb{R}^2$.
e) $R_3 \circ R_3 = R_3$.
f) $a = b$ and $b < c$ iff $a < c$: $R_3$.
g) $a \ne b$ and $b \le c$: always possible (choose $b \le c$ with $b \ne a$), so all of $\mathbb{R}^2$.
h) $a \ne b$ and $b \ne c$: for any $a, c$ choose $b$ different from both, so all of $\mathbb{R}^2$.