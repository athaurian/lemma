---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q175
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 175
question_label: Exercise 13
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q13
---
## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings that agree in their first and third bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

This is equality of the pair consisting of the first and third bits.

## Solution

Reflexive: $x$ agrees with itself in every position, so $x_1 = x_1$ and $x_3 = x_3$.

Symmetric: if $x_1 = y_1$ and $x_3 = y_3$, then $y_1 = x_1$ and $y_3 = x_3$.

Transitive: if $x_1 = y_1$, $x_3 = y_3$, $y_1 = z_1$, and $y_3 = z_3$, then $x_1 = z_1$ and $x_3 = z_3$.

Hence $R$ is an equivalence relation.
