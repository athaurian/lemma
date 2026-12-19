---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q122"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 122
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 23"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q114"
  - kind: problem
    label: "Exercise 24"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q115"
  - kind: problem
    label: "Exercise 25"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q116"
---

## Problem

Determine whether the relations represented by the directed graphs shown in Exercises 23-25 are reflexive, irreflexive, symmetric, antisymmetric, and/or transitive.

## Hint

Translate each property into a loop or arrow condition on the directed graph, then check the three relations of Exercises 23-25.

## Solution

Let $R_{23}, R_{24}, R_{25}$ denote the relations of Exercises 23, 24, 25:
$R_{23} = \{(a,b), (a,c), (b,c), (c,b)\}$,
$R_{24} = \{(a,a), (b,b), (c,c), (b,a), (a,c), (b,c)\}$,
$R_{25} = \{(b,a), (a,c), (d,b), (c,d)\}$.

- $R_{23}$: irreflexive only. There are no loops, but $(a,b) \in R_{23}$ without $(b,a)$, and $(b,c), (c,b) \in R_{23}$ without $(b,b)$, so it is neither symmetric, nor antisymmetric, nor transitive.
- $R_{24}$: reflexive, antisymmetric, and transitive. All loops are present, no pair occurs in both directions, and the composites close: $(b,a), (a,c)$ give $(b,c)$.
- $R_{25}$: irreflexive and antisymmetric. There are no loops and no two-way pairs, but $(b,a), (a,c) \in R_{25}$ while $(b,c) \notin R_{25}$, so it is not transitive.