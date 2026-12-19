---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q123"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 123
question_label: "Exercise 32"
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
    label: "Exercise 26"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q117"
  - kind: problem
    label: "Exercise 27"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q118"
  - kind: problem
    label: "Exercise 28"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q119"
---

## Problem

Determine whether the relations represented by the directed graphs shown in Exercises 26-28 are reflexive, irreflexive, symmetric, antisymmetric, asymmetric, and/or transitive.

## Hint

Loops decide reflexivity and irreflexivity, two-way arrows decide symmetry and antisymmetry, and missing composite arrows break transitivity.

## Solution

Let $R_{26}, R_{27}, R_{28}$ denote the relations of Exercises 26, 27, 28:
$R_{26} = \{(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (c,a), (c,d)\}$,
$R_{27} = \{(a,a), (b,b), (d,d), (a,b), (b,a), (a,c), (c,a), (b,c), (c,b)\}$,
$R_{28} = \{(a,b), (b,a), (c,d), (d,c)\}$.

- $R_{26}$: reflexive only. It has all loops, but $(a,b)$ and $(b,a)$ both occur, so it is not antisymmetric, and $(c,a), (a,b) \in R_{26}$ while $(c,b) \notin R_{26}$, so it is not transitive.
- $R_{27}$: symmetric only. It is not reflexive ($(c,c) \notin R_{27}$), it has loops so it is not irreflexive, it has two-way pairs so it is not antisymmetric or asymmetric, and $(c,b), (b,c) \in R_{27}$ while $(c,c) \notin R_{27}$, so it is not transitive.
- $R_{28}$: irreflexive and symmetric. It has no loops, but $(a,b)$ and $(b,a)$ both occur, and $(a,b), (b,a) \in R_{28}$ while $(a,a) \notin R_{28}$, so it is neither antisymmetric nor transitive.