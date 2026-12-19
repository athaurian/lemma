---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q56"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 725)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

When can the centerlines of the streets in a city be painted without traveling a street more than once? (Assume that all the streets are two-way streets.)

## Hint

Model intersections as vertices and street segments as edges. Painting without repetition is exactly an Euler trail of the multigraph.

## Solution

The streets form a multigraph $G$: vertices are intersections, edges are street segments (two-way, so $G$ is undirected). Painting every street exactly once while moving continuously means finding an Euler circuit or Euler path in $G$.

This is possible exactly when the streets reachable from the painter form one connected component and the number of odd-degree vertices is $0$ or $2$:

- all degrees even: an Euler circuit exists, so the painter can finish where they started,
- exactly two odd-degree vertices: an Euler path exists, so the painter must start and end at those two intersections.

If more than two intersections have odd degree, some street would have to be traveled twice.
