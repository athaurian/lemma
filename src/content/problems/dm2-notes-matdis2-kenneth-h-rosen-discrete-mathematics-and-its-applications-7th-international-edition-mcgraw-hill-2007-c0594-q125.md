---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q125"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 125
question_label: "Exercise 34"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be a relation on a set $A$. Explain how to use the directed graph representing $R$ to obtain the directed graph representing the complementary relation $\overline{R}$.

## Hint

The complement contains every ordered pair that the original relation misses.

## Solution

For every ordered pair $(u, v)$ of vertices, including the case $u = v$, draw the edge $u \to v$ in the directed graph of $\overline{R}$ exactly when the directed graph of $R$ has no edge $u \to v$. Equivalently, start from the complete directed graph on $A$, which has an arrow for every ordered pair of vertices and a loop at each vertex, and delete the edges of the graph of $R$. This works because $(u, v) \in \overline{R}$ exactly when $(u, v) \notin R$.
