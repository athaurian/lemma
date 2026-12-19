---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q78"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 33
question_label: "33"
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

![Graph of Exercise 33: a-b-g on top, e-c-d-f below with crossing edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q78-fig1.svg)

## Hint

Count pendant vertices.

## Solution

The vertices $e$, $f$, $g$ each have degree 1: $e$ is joined only to $c$, $f$ only to $d$, and $g$ only to $b$. A Hamilton path could have at most two endpoints, but each pendant vertex must be an endpoint of any path that visits it. Three pendant vertices make a Hamilton path - and therefore a Hamilton circuit - impossible.

So the graph has no Hamilton circuit and no Hamilton path.
