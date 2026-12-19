---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q118"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 118
question_label: "Exercise 27"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Figure is a monochrome raster crop of the source page."
  - "The double arrows between each pair of vertices are read as one edge in each direction, as elsewhere in the same figure."
---

## Problem

In Exercises 23-28 list the ordered pairs in the relations represented by the directed graphs.

![Directed graph 27 with vertices a, b, c, d and loops](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q118-fig1-fallback.png)

## Hint

Each pair of vertices is joined by two arrows, one in each direction, and some vertices carry loops.

## Solution

Reading the arrows of the graph:

- loops at $a$, $b$, and $d$: $(a,a), (b,b), (d,d)$,
- $a \to b$ and $b \to a$,
- $a \to c$ and $c \to a$,
- $b \to c$ and $c \to b$.

So

$$R = \{(a,a), (b,b), (d,d), (a,b), (b,a), (a,c), (c,a), (b,c), (c,b)\}.$$