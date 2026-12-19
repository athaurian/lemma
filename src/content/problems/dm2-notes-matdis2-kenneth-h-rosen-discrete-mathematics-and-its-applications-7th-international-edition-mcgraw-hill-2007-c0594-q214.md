---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q214
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 214
question_label: Exercise 52
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q52
---
## Problem

In Exercises 52 and 53, $R_n$ refers to the family of equivalence relations defined in Example 5. Recall that $s\,R_n\,t$, where $s$ and $t$ are two strings if $s = t$ or $s$ and $t$ are strings with at least $n$ characters that agree in their first $n$ characters.

Show that the partition of the set of all bit strings formed by equivalence classes of bit strings with respect to the equivalence relation $R_4$ is a refinement of the partition formed by equivalence classes of bit strings with respect to the equivalence relation $R_3$.

## Hint

If two strings agree in their first four bits, they agree in their first three.

## Solution

Suppose $s\,R_4\,t$. If $s = t$, then trivially $s\,R_3\,t$. Otherwise both strings have at least four characters and agree in their first four characters, so both have at least three characters and agree in their first three characters, that is, $s\,R_3\,t$.

Hence every $R_4$-class is contained in an $R_3$-class, so the $R_4$ partition refines the $R_3$ partition.
