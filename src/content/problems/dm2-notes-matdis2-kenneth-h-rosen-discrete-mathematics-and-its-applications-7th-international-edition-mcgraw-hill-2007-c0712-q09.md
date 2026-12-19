---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that in every simple graph there is a path from every vertex of odd degree to some other vertex of odd degree.

## Hint

The number of odd-degree vertices in any connected component is even (handshaking theorem).

## Solution

Let $v$ be a vertex of odd degree and let $C$ be its connected component. By the handshaking theorem, $\sum_{x \in C} \deg(x) = 2|E(C)|$ is even. A sum of integers is even only when an even number of the summands are odd, so $C$ contains an even number of odd-degree vertices. Since $v$ is one of them, there is another odd-degree vertex $w \neq v$ in $C$.

Because $C$ is connected, there is a path from $v$ to $w$ inside $C$, and $w$ has odd degree in the whole graph (degrees do not change when passing to a component). Hence every odd-degree vertex is joined by a path to another odd-degree vertex. $\blacksquare$
