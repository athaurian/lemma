---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q85"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 85
question_label: "Exercise 26"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Give an example to show that if $R$ and $S$ are both $n$-ary relations, then $\Pi_{i_1, i_2, \ldots, i_m}(R \cap S)$ may be different from $\Pi_{i_1, i_2, \ldots, i_m}(R) \cap \Pi_{i_1, i_2, \ldots, i_m}(S)$.

## Hint

Two relations can share a projection without sharing any tuple, so make $R$ and $S$ disjoint but project onto the same component.

## Solution

Take $n = 2$, $m = 1$, $i_1 = 1$, $R = \{(1, 2)\}$, and $S = \{(1, 3)\}$. Then $R \cap S = \varnothing$, so
$$\Pi_1(R \cap S) = \varnothing.$$
Since $\Pi_1(R) = \Pi_1(S) = \{(1)\}$,
$$\Pi_1(R) \cap \Pi_1(S) = \{(1)\}.$$
Since $\varnothing \ne \{(1)\}$, the two relations differ.
