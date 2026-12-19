---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 10
question_label: "9.6 #10"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 9–11 determine whether the relation with the directed graph shown is a partial order.

![Directed graph of Exercise 10: four vertices with self-loops and five directed edges among them](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q10-fig1.svg)

## Hint

Check the three properties. Reflexivity comes from the loops and antisymmetry from the absence of two-way edges. For transitivity, look at the two-step path $c \to d \to b$.

## Solution

The relation is reflexive (a loop at every vertex) and antisymmetric (no two distinct vertices are joined in both directions). It is not transitive: there are edges $c \to d$ and $d \to b$, but no edge $c \to b$.

Hence it is not a partial order.
