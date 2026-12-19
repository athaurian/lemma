---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q226
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 226
question_label: Exercise 64
points: null
language: en
topics:
- relations
difficulty: 3
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q64
---
## Problem

Do we necessarily get an equivalence relation when we form the symmetric closure of the reflexive closure of the transitive closure of a relation?

## Hint

The last step, adding reverse pairs, can destroy transitivity. Look for a small counterexample.

## Solution

No. Take $A = \{a, b, c\}$ and $R = \{(a, b), (c, b)\}$.

The transitive closure is $R$ itself, since there is no chain of two related pairs. Its reflexive closure adds $(a,a), (b,b), (c,c)$. Its symmetric closure adds $(b, a)$ and $(b, c)$.

The result contains $(a, b)$ and $(b, c)$ but not $(a, c)$, so it is not transitive, hence not an equivalence relation.
