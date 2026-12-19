---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q120"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 120
question_label: "Exercise 29"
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

How can the directed graph of a relation $R$ on a finite set $A$ be used to determine whether a relation is asymmetric?

## Hint

Asymmetry forbids an edge together with its reverse, and a loop is its own reverse.

## Solution

$R$ is asymmetric exactly when $(a, b) \in R$ implies $(b, a) \notin R$ for all $a, b \in A$. In the directed graph this means two things: no vertex carries a loop, since a loop $a \to a$ is an edge whose reverse is itself, and for every pair of distinct vertices $a, b$ at most one of the arrows $a \to b$ and $b \to a$ is present. So inspect each vertex for a loop and each pair of vertices for arrows in both directions. The relation is asymmetric exactly when none of these is found.
