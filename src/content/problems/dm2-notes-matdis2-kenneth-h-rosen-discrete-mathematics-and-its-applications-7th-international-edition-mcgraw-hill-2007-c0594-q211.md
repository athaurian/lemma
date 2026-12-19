---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q211
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 211
question_label: Exercise 49
points: null
language: en
topics:
- relations
- number-theory
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q49
---
## Problem

Show that the partition formed from congruence classes modulo 6 is a refinement of the partition formed from congruence classes modulo 3.

## Hint

Every multiple of 6 is a multiple of 3: show $[r]_6 \subseteq [r]_3$.

## Solution

A block of the mod-6 partition is $[r]_6 = \{6k + r : k \in \mathbb{Z}\}$. Every element has the form $6k + r = 3(2k) + r$, so it is congruent to $r$ modulo 3, that is, $[r]_6 \subseteq [r]_3$.

Hence each mod-6 class is contained in one mod-3 class:
$$[0]_6, [3]_6 \subseteq [0]_3, \qquad [1]_6, [4]_6 \subseteq [1]_3, \qquad [2]_6, [5]_6 \subseteq [2]_3.$$
This is exactly the definition of refinement.
