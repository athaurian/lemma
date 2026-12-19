---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q138"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 138
question_label: "Exercise 11"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 5"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q132"
  - kind: problem
    label: "Exercise 6"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q133"
  - kind: problem
    label: "Exercise 7"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q134"
---

## Problem

Find the directed graph of the smallest relation that is both reflexive and symmetric that contains each of the relations with directed graphs shown in Exercises 5-7.

## Hint

Combine the reflexive closure (add all loops) with the symmetric closure (add all reverse arrows). The result is the smallest relation with both properties that contains $R$.

## Solution

The smallest relation that is both reflexive and symmetric and contains $R$ is $R \cup R^{-1} \cup \Delta$.

- Exercise 5: add loops at $a, b, c, d$ and the reverses $(c,a)$, $(b,d)$. Edges: $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow d$, $c \leftrightarrow d$, with loops at all four vertices.
- Exercise 6: add loops at $b, c, d$ and the reverses $(b,a)$, $(a,c)$, $(b,c)$. Edges: $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow c$, with loops at all four vertices.
- Exercise 7: add loops at $a, b, c, d$ and the reverse $(d,a)$. Edges: $a \leftrightarrow b$, $a \leftrightarrow c$, $b \leftrightarrow d$, $a \leftrightarrow d$, with loops at all four vertices.