---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q77"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 77
question_label: "Exercise 18"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. How many components are there in the $n$-tuples in the table obtained by applying the join operator $J_3$ to two tables with 5-tuples and 8-tuples, respectively?

## Hint

The join $J_p(R, S)$ of relations of degree $m$ and $n$ has degree $m + n - p$.

## Solution

Here $m = 5$, $n = 8$, and $p = 3$, so the join has degree
$$m + n - p = 5 + 8 - 3 = 10.$$
Hence each tuple of the joined table has 10 components: the first $5 - 3 = 2$ from the first table, the 3 shared components, and the last $8 - 3 = 5$ from the second table.
