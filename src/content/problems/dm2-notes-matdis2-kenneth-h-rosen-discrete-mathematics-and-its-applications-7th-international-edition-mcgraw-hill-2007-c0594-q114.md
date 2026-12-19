---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q114"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 114
question_label: "Exercise 23"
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
---

## Problem

In Exercises 23-28 list the ordered pairs in the relations represented by the directed graphs.

![Directed graph 23 with vertices a, b, c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q114-fig1-fallback.png)

## Hint

Each arrow $u \to v$ of the directed graph contributes the ordered pair $(u,v)$ to the relation, and a loop $u \to u$ contributes $(u,u)$.

## Solution

Reading the arrows of the graph:

- $a \to b$ and $a \to c$,
- $b \to c$ and $c \to b$ (the two arrows between $b$ and $c$ point in opposite directions).

So

$$R = \{(a,b), (a,c), (b,c), (c,b)\}.$$