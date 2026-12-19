---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q187
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 187
question_label: Exercise 25
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q25
---
## Problem

Show that the relation $R$ on the set of all bit strings such that $s\,R\,t$ if and only if $s$ and $t$ contain the same number of 1s is an equivalence relation.

## Hint

Having the same number of 1s is equality of the value of the map that counts 1s.

## Solution

Let $\#_1(s)$ denote the number of 1s in $s$. Then $s\,R\,t \iff \#_1(s) = \#_1(t)$.

Reflexive: $\#_1(s) = \#_1(s)$.

Symmetric: if $\#_1(s) = \#_1(t)$, then $\#_1(t) = \#_1(s)$.

Transitive: if $\#_1(s) = \#_1(t)$ and $\#_1(t) = \#_1(u)$, then $\#_1(s) = \#_1(u)$.

Hence $R$ is an equivalence relation.
