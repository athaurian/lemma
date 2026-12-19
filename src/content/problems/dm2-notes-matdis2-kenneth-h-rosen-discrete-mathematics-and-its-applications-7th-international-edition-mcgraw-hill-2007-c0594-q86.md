---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q86"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 86
question_label: "Exercise 27"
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

27. Give an example to show that if $R$ and $S$ are both $n$-ary relations, then $\Pi_{i_1, i_2, \ldots, i_m}(R - S)$ may be different from $\Pi_{i_1, i_2, \ldots, i_m}(R) - \Pi_{i_1, i_2, \ldots, i_m}(S)$.

## Hint

Put a tuple in $S$ whose projection also arises from a tuple of $R$ that is not in $S$.

## Solution

Take $n = 2$, $m = 1$, $i_1 = 1$, $R = \{(1, 2), (1, 3)\}$, and $S = \{(1, 3)\}$. Then $R - S = \{(1, 2)\}$, so
$$\Pi_1(R - S) = \{(1)\}.$$
Since $\Pi_1(R) = \Pi_1(S) = \{(1)\}$,
$$\Pi_1(R) - \Pi_1(S) = \varnothing.$$
Since $\{(1)\} \ne \varnothing$, the two relations differ.
