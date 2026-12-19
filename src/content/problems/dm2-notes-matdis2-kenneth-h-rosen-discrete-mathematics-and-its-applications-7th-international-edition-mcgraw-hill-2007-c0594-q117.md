---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q117"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 117
question_label: "Exercise 26"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Figure is a monochrome raster crop of the source page."
---

## Problem

In Exercises 23-28 list the ordered pairs in the relations represented by the directed graphs.

![Directed graph 26 with vertices a, b, c, d and loops](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q117-fig1-fallback.png)

## Hint

Combine the loops with the arrows: between $a$ and $b$ there are two arrows, one in each direction.

## Solution

Reading the arrows of the graph:

- loops at $a$, $b$, $c$, and $d$: $(a,a), (b,b), (c,c), (d,d)$,
- $a \to b$ and $b \to a$ (the two arrows between $a$ and $b$),
- $c \to a$ (the vertical arrow points up),
- $c \to d$.

So

$$R = \{(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (c,a), (c,d)\}.$$