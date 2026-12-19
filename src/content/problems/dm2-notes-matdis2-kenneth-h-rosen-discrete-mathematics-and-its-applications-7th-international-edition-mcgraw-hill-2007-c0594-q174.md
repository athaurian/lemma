---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q174
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 174
question_label: Exercise 12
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
- dm1-notes-rosen-discrete-math-8e-c0661-q12
---
## Problem

Show that the relation $R$ consisting of all pairs $(x, y)$ such that $x$ and $y$ are bit strings of length three or more that agree except perhaps in their first three bits is an equivalence relation on the set of all bit strings of length three or more.

## Hint

Such strings have the same length and are identical from the fourth bit on, so this is equality of a derived value, the tail.

## Solution

Precisely, for strings $x, y$ of length at least three, $x\,R\,y$ means that $x$ and $y$ have the same length and $x_i = y_i$ for every position $i \ge 4$. Equivalently, deleting the first three bits from $x$ and from $y$ gives the same string.

Reflexive: deleting the first three bits of $x$ gives the same string as itself.

Symmetric: equality of the two tails is symmetric.

Transitive: if the tail of $x$ equals the tail of $y$ and the tail of $y$ equals the tail of $z$, then the tail of $x$ equals the tail of $z$.

Hence $R$ is an equivalence relation.
