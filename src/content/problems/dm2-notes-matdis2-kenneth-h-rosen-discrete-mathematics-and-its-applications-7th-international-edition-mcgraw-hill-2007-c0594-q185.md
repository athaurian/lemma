---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q185"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 185
question_label: "Exercise 23"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Figure is a monochrome raster crop of the source page."
---

## Problem

In Exercises 21-23 determine whether the relation with the directed graph shown is an equivalence relation.

![Directed graph 23 with vertices a, b, c, d forming a square](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q185-fig1-fallback.png)

## Hint

The graph has every loop and every side of the square in both directions. Test transitivity along two sides.

## Solution

Reading the graph (square with $a, b$ on top and $c, d$ below): loops at all four vertices, and two-way arrows along each side, $a \leftrightarrow b$, $a \leftrightarrow d$, $b \leftrightarrow c$, $d \leftrightarrow c$. That is,

$$R = \{(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (a,d), (d,a), (b,c), (c,b), (c,d), (d,c)\}.$$

$R$ is reflexive and symmetric, but it is not transitive: $(a,b) \in R$ and $(b,c) \in R$, yet $(a,c) \notin R$. So it is not an equivalence relation.