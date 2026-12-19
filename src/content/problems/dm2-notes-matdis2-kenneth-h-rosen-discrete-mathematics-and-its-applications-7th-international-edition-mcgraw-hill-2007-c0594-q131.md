---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q131"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 131
question_label: "Exercise 4"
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

How can the directed graph representing the reflexive closure of a relation on a finite set be constructed from the directed graph of the relation?

## Hint

Reflexivity corresponds to a loop at every vertex.

## Solution

Add a loop at every vertex that does not already have one, and keep every existing edge. The reflexive closure is $R \cup \Delta$ with $\Delta = \{(v, v) \mid v \in A\}$, and the directed graph of a union is the union of the directed graphs: the graph of $R$ together with one loop at each vertex. Nothing else changes. Every reflexive relation containing $R$ must contain those loops, so no smaller modification works.
