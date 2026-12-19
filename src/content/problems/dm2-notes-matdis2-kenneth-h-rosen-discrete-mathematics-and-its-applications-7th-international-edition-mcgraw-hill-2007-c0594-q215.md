---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q215"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 215
question_label: "Exercise 53"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Exercises 52 and 53, $R_n$ refers to the family of equivalence relations defined in Example 5. Recall that $s\,R_n\,t$, where $s$ and $t$ are two strings if $s = t$ or $s$ and $t$ are strings with at least $n$ characters that agree in their first $n$ characters.

Show that the partition of the set of all identifiers in C formed by the equivalence classes of identifiers with respect to the equivalence relation $R_{31}$ is a refinement of the partition formed by equivalence classes of identifiers with respect to the equivalence relation $R_8$. (Compilers for "old" C consider identifiers the same when their names agree in their first eight characters, while compilers in standard C consider identifiers the same when their names agree in their first 31 characters.)

## Hint

Agreement in the first 31 characters implies agreement in the first 8.

## Solution

If two identifiers are related by $R_{31}$, they are equal or both have at least 31 characters and agree in their first 31 characters. In either case they agree in their first 8 characters (or are equal), so they are related by $R_8$.

Hence every $R_{31}$-class is contained in an $R_8$-class: the $R_{31}$ partition is a refinement of the $R_8$ partition.
