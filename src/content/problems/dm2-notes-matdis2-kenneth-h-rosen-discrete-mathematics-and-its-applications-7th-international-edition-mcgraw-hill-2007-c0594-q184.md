---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q184"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 184
question_label: "Exercise 22"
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

![Directed graph 22 with vertices a, b, c, d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q184-fig1-fallback.png)

## Hint

Check the three defining properties directly on the graph, or identify the classes the graph suggests.

## Solution

Reading the graph: loops at $a, b, c, d$, two-way arrows $a \leftrightarrow d$ and $b \leftrightarrow c$. That is,

$$R = \{(a,a), (b,b), (c,c), (d,d), (a,d), (d,a), (b,c), (c,b)\}.$$

$R$ is reflexive, symmetric, and transitive: the only nontrivial related pairs are $(a,d)$ and $(b,c)$, and each is closed under composition with its reverse (for example $(a,d), (d,a)$ give $(a,a)$). So it is an equivalence relation, with equivalence classes $[a] = [d] = \{a,d\}$ and $[b] = [c] = \{b,c\}$.