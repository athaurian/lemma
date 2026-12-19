---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 9
question_label: "9.6 #9"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 9–11 determine whether the relation with the directed graph shown is a partial order.

![Directed graph of Exercise 9: four vertices with self-loops and three directed edges among them](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q09-fig1.svg)

## Hint

A partial order must be reflexive, antisymmetric, and transitive. Every vertex having a self-loop settles reflexivity, and here no pair of distinct vertices is joined in both directions. Check transitivity along the two-step paths.

## Solution

The relation is reflexive (a loop at every vertex) and antisymmetric (no two distinct vertices are joined in both directions). It is not transitive: there are edges $a \to b$ and $b \to d$, but no edge $a \to d$.

Hence it is not a partial order.
