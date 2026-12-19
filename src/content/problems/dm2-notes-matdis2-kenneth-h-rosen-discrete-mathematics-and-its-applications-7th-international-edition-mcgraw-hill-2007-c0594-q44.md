---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q44"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 44
question_label: "Exercise 44"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 42"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q42"
---

## Problem

Which of the 16 relations on $\{0, 1\}$, which you listed in Exercise 42, are

a) reflexive?
b) irreflexive?
c) symmetric?
d) antisymmetric?
e) asymmetric?
f) transitive?

## Hint

Count the free choices: the diagonal pairs $(0,0), (1,1)$ and the off-diagonal pair $(0,1), (1,0)$ behave independently for most properties. For transitivity, test each of the 16 relations.

## Solution

a) Reflexive: both $(0,0)$ and $(1,1)$ present, off-diagonal free: 4 relations.
b) Irreflexive: neither diagonal pair present: 4 relations.
c) Symmetric: $(0,1)$ and $(1,0)$ both present or both absent, diagonals free: 8 relations.
d) Antisymmetric: not both $(0,1)$ and $(1,0)$ present (3 choices), diagonals free: $3 \cdot 4 = 12$ relations.
e) Asymmetric: no diagonal pairs and not both off-diagonal pairs: 3 relations.
f) Transitive: 13 relations. The three failures are $\{(0,1), (1,0)\}$, $\{(0,0), (0,1), (1,0)\}$, and $\{(0,1), (1,0), (1,1)\}$. For example, $\{(0,1), (1,0)\}$ contains $(0,1)$ and $(1,0)$ but not $(0,0)$. Every other relation is transitive.