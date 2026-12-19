---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q35"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 35
question_label: "Exercise 35"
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
---

## Problem

Find

a) $R_2 \cup R_4$.
b) $R_3 \cup R_6$.
c) $R_3 \cap R_6$.
d) $R_4 \cap R_6$.
e) $R_3 - R_6$.
f) $R_6 - R_3$.
g) $R_2 \oplus R_6$.
h) $R_3 \oplus R_5$.

## Hint

Use the same definitions as in Exercise 34 and keep track of which relation contains which.

## Solution

With $R_1$: $a > b$, $R_2$: $a \ge b$, $R_3$: $a < b$, $R_4$: $a \le b$, $R_5$: $a = b$, $R_6$: $a \ne b$:

a) $R_4 \subseteq R_2$, so $R_2 \cup R_4 = R_2$ (all of $\mathbb{R}^2$).
b) $R_3 \subseteq R_6$, so $R_3 \cup R_6 = R_6$.
c) $R_3 \cap R_6 = R_3$.
d) $a \le b$ and $a \ne b$ gives $R_3$ ($a < b$).
e) $R_3 \subseteq R_6$, so $R_3 - R_6 = \emptyset$.
f) $a \ne b$ and not $a < b$ gives $R_1$ ($a > b$).
g) $R_6 \subseteq R_2$, so $R_2 \oplus R_6 = R_2 - R_6 = R_5$.
h) $R_3$ and $R_5$ are disjoint, so $R_3 \oplus R_5 = R_3 \cup R_5 = R_4$.