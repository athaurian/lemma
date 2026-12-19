---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q183"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 183
question_label: "Exercise 21"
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

![Directed graph 21 with vertices a, b, c, d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q183-fig1-fallback.png)

## Hint

An equivalence relation needs loops at every vertex, two-way arrows, and transitivity: every two-step path must have a shortcut.

## Solution

Reading the graph: loops at $a, b, c, d$, and two-way arrows $a \leftrightarrow c$, $a \leftrightarrow d$. That is,

$$R = \{(a,a), (b,b), (c,c), (d,d), (a,c), (c,a), (a,d), (d,a)\}.$$

$R$ is reflexive and symmetric, but it is not transitive: $(c,a) \in R$ and $(a,d) \in R$, yet $(c,d) \notin R$. So it is not an equivalence relation.