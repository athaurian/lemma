---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q75"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 30
question_label: "30"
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

![Graph of Exercise 30: two triangles a-b-c and d-e-f joined by the bridge c-f](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q75-fig1.svg)

## Hint

Look for a bridge: a Hamilton circuit cannot cross a cut edge.

## Solution

The edge $\{c, f\}$ is a bridge: deleting it separates $\{a, b, c\}$ from $\{d, e, f\}$. A Hamilton circuit would have to pass between the two sides, but a circuit that enters the other side through $\{c, f\}$ must leave through it as well, using the bridge twice - impossible in a circuit.

So there is no Hamilton circuit. There is a Hamilton path: $a, b, c, f, d, e$.
