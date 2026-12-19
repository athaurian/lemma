---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q230"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 230
question_label: "Exercise 68"
points: null
language: "en"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Let $p(n)$ denote the number of different equivalence relations on a set with $n$ elements (and by Theorem 2 the number of partitions of a set with $n$ elements). Show that $p(n)$ satisfies the recurrence relation
$$p(n) = \sum_{j=0}^{n-1} C(n-1, j)\, p(n-j-1)$$
and the initial condition $p(0) = 1$. (Note: The numbers $p(n)$ are called Bell numbers after the American mathematician E. T. Bell.)

## Hint

Classify partitions of $\{1, \ldots, n\}$ by the size of the block containing one fixed element.

## Solution

For $n \ge 1$, consider a partition of $\{1, \ldots, n\}$ and let $B$ be the block containing $n$. If $B$ has $j$ elements besides $n$, those $j$ elements are chosen from the remaining $n - 1$ elements in $C(n-1, j)$ ways, and the remaining $n - j - 1$ elements are partitioned in $p(n - j - 1)$ ways.

Summing over $j = 0, 1, \ldots, n-1$ gives
$$p(n) = \sum_{j=0}^{n-1} C(n-1, j)\, p(n-j-1).$$

The empty set has exactly one partition, so $p(0) = 1$.
