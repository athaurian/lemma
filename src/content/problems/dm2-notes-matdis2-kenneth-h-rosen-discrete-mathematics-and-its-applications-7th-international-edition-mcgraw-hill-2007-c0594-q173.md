---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q173
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 173
question_label: Exercise 11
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
- dm1-notes-rosen-discrete-math-8e-c0661-q11
---
## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings of length three or more that agree in their first three bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

Agreement in a fixed set of positions behaves like equality of a prefix.

## Solution

Let $S$ be the set of bit strings of length at least three, and let $x_1x_2x_3$ denote the first three bits of $x \in S$.

Reflexive: $x$ agrees with itself in its first three bits, so $x\,R\,x$.

Symmetric: if $x\,R\,y$, then $x_1x_2x_3 = y_1y_2y_3$, so $y_1y_2y_3 = x_1x_2x_3$ and $y\,R\,x$.

Transitive: if $x\,R\,y$ and $y\,R\,z$, then $x_1x_2x_3 = y_1y_2y_3 = z_1z_2z_3$, so $x\,R\,z$.

Hence $R$ is an equivalence relation.
