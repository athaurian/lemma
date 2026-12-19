---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q09
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 9
question_label: Exercise 9
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q09
---

## Problem

Show that the relation $R = \emptyset$ on the empty set $S = \emptyset$ is reflexive, symmetric, and transitive.

## Hint

Every statement of the form "for all $a \in S$" is vacuously true when $S$ is empty.

## Solution

Reflexive: we need $(a,a) \in R$ for every $a \in S$. Since $S = \emptyset$, there is no $a$ to check, so the statement holds vacuously.

Symmetric: for all $a, b \in S$, $(a,b) \in R$ implies $(b,a) \in R$. Again there are no such $a, b$, so the statement holds vacuously.

Transitive: for all $a, b, c \in S$, $(a,b) \in R$ and $(b,c) \in R$ imply $(a,c) \in R$. This is vacuously true for the same reason.