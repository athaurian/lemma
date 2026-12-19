---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 11
question_label: "9.6 #11"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 9–11 determine whether the relation with the directed graph shown is a partial order.

![Directed graph of Exercise 11: four vertices with self-loops and two directed edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q11-fig1.svg)

## Hint

All three properties are quick here: the loops give reflexivity, there is no two-way edge, and the only non-loop edges go between wholly unrelated vertices.

## Solution

The relation is reflexive (a loop at every vertex) and antisymmetric (no two distinct vertices are joined in both directions). It is transitive: the only non-loop edges are $a \to b$ and $d \to c$, and neither can be followed by another non-loop edge.

Hence it is a partial order.
