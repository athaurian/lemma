---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q02
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 2
question_label: Exercise 2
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
- dm1-notes-rosen-discrete-math-8e-c0622-q02
---

## Problem

a) List all the ordered pairs in the relation $R = \{(a, b) \mid a \text{ divides } b\}$ on the set $\{1, 2, 3, 4, 5, 6\}$.
b) Display this relation graphically, as was done in Example 4.
c) Display this relation in tabular form, as was done in Example 4.

## Hint

$a$ divides $b$ when $b = ka$ for some positive integer $k$. For the graphical display, use the zero-one matrix of the relation with rows and columns indexed by $1, \dots, 6$.

## Solution

a) Pair each $a$ with its multiples in the set:

$$R = \{(1,1), (1,2), (1,3), (1,4), (1,5), (1,6), (2,2), (2,4), (2,6), (3,3), (3,6), (4,4), (5,5), (6,6)\}.$$

b) Graphically, the relation is the directed graph with vertices $1, \dots, 6$ and an edge $a \to b$ for each pair above (loops at every vertex). Equivalently, its zero-one matrix (row $a$, column $b$) is

| $a \backslash b$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 0 | 1 | 0 | 1 | 0 | 1 |
| 3 | 0 | 0 | 1 | 0 | 0 | 1 |
| 4 | 0 | 0 | 0 | 1 | 0 | 0 |
| 5 | 0 | 0 | 0 | 0 | 1 | 0 |
| 6 | 0 | 0 | 0 | 0 | 0 | 1 |

c) In tabular form, one row per first element:

| $a$ | $b$ with $a \mid b$ |
| --- | --- |
| 1 | 1, 2, 3, 4, 5, 6 |
| 2 | 2, 4, 6 |
| 3 | 3, 6 |
| 4 | 4 |
| 5 | 5 |
| 6 | 6 |