---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q231
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 231
question_label: Exercise 69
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
references:
- kind: problem
  label: Exercise 68
  id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q230
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q69
---
## Problem

Use Exercise 68 to find the number of different equivalence relations on a set with $n$ elements, where $n$ is a positive integer not exceeding 10.

## Hint

Iterate $p(n) = \sum_{j=0}^{n-1} C(n-1, j)\, p(n-j-1)$ starting from $p(0) = 1$ and use Pascal's triangle.

## Solution

With $p(0) = 1$ and the recurrence of Exercise 68:

$p(1) = C(0,0)p(0) = 1$

$p(2) = C(1,0)p(1) + C(1,1)p(0) = 1 + 1 = 2$

$p(3) = 2 + 2\cdot 1 + 1 = 5$

$p(4) = 5 + 3\cdot 2 + 3\cdot 1 + 1 = 15$

$p(5) = 15 + 4\cdot 5 + 6\cdot 2 + 4\cdot 1 + 1 = 52$

$p(6) = 52 + 5\cdot 15 + 10\cdot 5 + 10\cdot 2 + 5\cdot 1 + 1 = 203$

$p(7) = 203 + 6\cdot 52 + 15\cdot 15 + 20\cdot 5 + 15\cdot 2 + 6\cdot 1 + 1 = 877$

$p(8) = 877 + 7\cdot 203 + 21\cdot 52 + 35\cdot 15 + 35\cdot 5 + 21\cdot 2 + 7\cdot 1 + 1 = 4140$

$p(9) = 4140 + 8\cdot 877 + 28\cdot 203 + 56\cdot 52 + 70\cdot 15 + 56\cdot 5 + 28\cdot 2 + 8\cdot 1 + 1 = 21147$

$p(10) = 21147 + 9\cdot 4140 + 36\cdot 877 + 84\cdot 203 + 126\cdot 52 + 126\cdot 15 + 84\cdot 5 + 36\cdot 2 + 9\cdot 1 + 1 = 115975$

So the numbers of equivalence relations on sets with $1, 2, \ldots, 10$ elements are $1, 2, 5, 15, 52, 203, 877, 4140, 21147, 115975$.
