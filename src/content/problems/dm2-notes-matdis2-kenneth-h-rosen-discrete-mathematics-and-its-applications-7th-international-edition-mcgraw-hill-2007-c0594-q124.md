---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q124"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 124
question_label: "Exercise 33"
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

Let $R$ be a relation on a set $A$. Explain how to use the directed graph representing $R$ to obtain the directed graph representing the inverse relation $R^{-1}$.

## Hint

The inverse relation swaps the two endpoints of every ordered pair.

## Solution

Keep the same vertex set and reverse the direction of every arrow: if the directed graph of $R$ contains an edge $u \to v$, then the directed graph of $R^{-1}$ contains the edge $v \to u$, and it contains no other edges. Loops are unchanged, since $u \to u$ reverses to itself. This is correct because $(u, v) \in R$ exactly when $(v, u) \in R^{-1}$.
