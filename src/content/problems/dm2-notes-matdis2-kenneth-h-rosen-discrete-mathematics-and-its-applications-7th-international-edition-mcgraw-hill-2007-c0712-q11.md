---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 31–33 find all the cut vertices of the given graph.

![Graph of Exercise 32: two triangles a, b, c and d, e, f joined by the edge c, d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q11-fig1.svg)

## Hint

The two triangles are joined through a single edge. Deleting either endpoint of the joining edge separates them.

## Solution

The graph is the triangle $a, b, c$ joined to the triangle $d, e, f$ by the edge $\{c, d\}$.

- Removing $c$ isolates the triangle $d, e, f$ from $a, b$ (and $d$), so $c$ is a cut vertex.
- Removing $d$ likewise separates $a, b, c$ from $e, f$, so $d$ is a cut vertex.
- Removing $a$ or $b$ leaves a path through $c$ and both triangles connected. Removing $e$ or $f$ leaves the triangle $a, b, c$, the edge $c d$ and a path, connected.

So the cut vertices are $\boxed{c \text{ and } d}$.
