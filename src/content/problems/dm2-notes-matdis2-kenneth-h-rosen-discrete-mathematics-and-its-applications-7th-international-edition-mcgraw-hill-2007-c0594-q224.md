---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q224
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 224
question_label: Exercise 62
points: null
language: en
topics:
- relations
- advanced-counting
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q62
---
## Problem

Determine the number of different equivalence relations on a set with four elements by listing them.

## Hint

List the partitions of a 4-element set by number of blocks.

## Solution

Let the set be $\{1, 2, 3, 4\}$. The partitions are:

one block: $\{1, 2, 3, 4\}$ (1)

two blocks: $\{1\}\{2, 3, 4\}$, $\{2\}\{1, 3, 4\}$, $\{3\}\{1, 2, 4\}$, $\{4\}\{1, 2, 3\}$, $\{1, 2\}\{3, 4\}$, $\{1, 3\}\{2, 4\}$, $\{1, 4\}\{2, 3\}$ (7)

three blocks: $\{1, 2\}\{3\}\{4\}$, $\{1, 3\}\{2\}\{4\}$, $\{1, 4\}\{2\}\{3\}$, $\{2, 3\}\{1\}\{4\}$, $\{2, 4\}\{1\}\{3\}$, $\{3, 4\}\{1\}\{2\}$ (6)

four blocks: $\{1\}\{2\}\{3\}\{4\}$ (1)

In total $1 + 7 + 6 + 1 = 15$, so $p(4) = 15$.
