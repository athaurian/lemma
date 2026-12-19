---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q133"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 133
question_label: "Exercise 6"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Figure is a monochrome raster crop of the source page."
---

## Problem

In Exercises 5-7 draw the directed graph of the reflexive closure of the relations with the directed graph shown.

![Directed graph 6: triangle a, b, c with isolated d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q133-fig1-fallback.png)

## Hint

Add the missing loops. Vertex $a$ already has one, and the isolated vertex $d$ needs one too.

## Solution

The given relation is $R = \{(a,a), (a,b), (c,a), (c,b)\}$ on $\{a,b,c,d\}$.

The reflexive closure is $R \cup \Delta$. Keep the loop at $a$, the arrows $a \to b$, $c \to a$, $c \to b$, and add loops at $b$, $c$, and $d$. The isolated vertex $d$ becomes a single loop.