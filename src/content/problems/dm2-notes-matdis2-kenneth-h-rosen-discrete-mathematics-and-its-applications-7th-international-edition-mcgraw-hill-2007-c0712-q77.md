---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q77"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 30–36 determine whether the given graph has a Hamilton circuit. If it does, find such a circuit. If it does not, give an argument to show why no such circuit exists.

![Graph of Exercise 32: a square a-b-e-d with centre c and pendant f at e](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q77-fig1.svg)

## Hint

A pendant vertex cannot be part of a Hamilton circuit.

## Solution

The vertex $f$ has degree 1 (it is pendant). Any Hamilton circuit through $f$ would need two edges incident with $f$, which do not exist. So there is no Hamilton circuit.

There is a Hamilton path: $b, c, a, d, e, f$.
