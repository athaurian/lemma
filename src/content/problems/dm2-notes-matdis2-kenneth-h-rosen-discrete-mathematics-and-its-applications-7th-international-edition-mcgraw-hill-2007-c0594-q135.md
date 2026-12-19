---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q135"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 135
question_label: "Exercise 8"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How can the directed graph representing the symmetric closure of a relation on a finite set be constructed from the directed graph for this relation?

## Hint

For every directed edge, the opposite edge must also be present.

## Solution

For every edge $u \to v$ in the graph, add the reverse edge $v \to u$ if it is missing, and keep all original edges. The graph of $R^{-1}$ is the graph of $R$ with every edge reversed, and the symmetric closure is $R \cup R^{-1}$, whose graph is the union of the two graphs. Loops are their own reverse. This is the smallest change: any symmetric relation containing $R$ must contain $v \to u$ whenever it contains $u \to v$, and adding exactly the reverse edges makes the relation symmetric.
