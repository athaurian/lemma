---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 2
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 531)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of permutations of a set with $n$ elements.

b) Use this recurrence relation to find the number of permutations of a set with $n$ elements using iteration.

## Hint

Fix the position of one element, then permute the remaining $n - 1$ elements.

## Solution

a) Let $P_n$ be the number of permutations of a set with $n$ elements. In a permutation of $n$ elements, the first position can be filled in $n$ ways, and the remaining $n - 1$ elements can be arranged in $P_{n-1}$ ways. Hence
$$P_n = nP_{n-1} \quad \text{for } n \ge 2,$$
with the initial condition $P_1 = 1$.

b) Iterating the recurrence,
$$P_n = nP_{n-1} = n(n-1)P_{n-2} = \cdots = n(n-1)\cdots 2 \cdot P_1 = n!.$$
So a set with $n$ elements has $n!$ permutations.
