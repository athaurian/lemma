---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q34"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 34
question_label: "Exercise 34"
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

a) $R_1 \cup R_3$.
b) $R_1 \cup R_5$.
c) $R_2 \cap R_4$.
d) $R_3 \cap R_5$.
e) $R_1 - R_2$.
f) $R_2 - R_1$.
g) $R_1 \oplus R_3$.
h) $R_2 \oplus R_4$.

## Hint

The relations are $R_1 = \{(a,b) \in \mathbb{R}^2 \mid a > b\}$, $R_2 = \{(a,b) \in \mathbb{R}^2 \mid a \ge b\}$, $R_3 = \{(a,b) \in \mathbb{R}^2 \mid a < b\}$, $R_4 = \{(a,b) \in \mathbb{R}^2 \mid a \le b\}$, $R_5 = \{(a,b) \in \mathbb{R}^2 \mid a = b\}$, and $R_6 = \{(a,b) \in \mathbb{R}^2 \mid a \ne b\}$. Combine the inequalities.

## Solution

Here $R_1$: $a > b$, $R_2$: $a \ge b$, $R_3$: $a < b$, $R_4$: $a \le b$, $R_5$: $a = b$, $R_6$: $a \ne b$.

a) $a > b$ or $a < b$ gives $R_6$ (all pairs with $a \ne b$).
b) $a > b$ or $a = b$ gives $R_2$ ($a \ge b$).
c) $a \ge b$ and $a \le b$ gives $R_5$ ($a = b$).
d) $a < b$ and $a = b$ is impossible: $\emptyset$.
e) $a > b$ and not $a \ge b$ is impossible: $\emptyset$, since $R_1 \subseteq R_2$.
f) $a \ge b$ and not $a > b$ gives $R_5$ ($a = b$).
g) Exactly one of $a > b$, $a < b$ holds iff $a \ne b$: $R_6$.
h) Exactly one of $a \ge b$, $a \le b$ holds iff $a \ne b$: $R_6$.