---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q35"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 35
question_label: "Exercise 35"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $J(n)$ satisfies the recurrence relation $J(2n) = 2J(n) - 1$ and $J(2n+1) = 2J(n) + 1$, for $n \ge 1$, and $J(1) = 1$.

## Hint

After one pass around a circle of $2n$ (or $2n+1$) people, all the even-numbered people are gone.

## Solution

Consider first $2n$ people. The first pass eliminates $2, 4, \ldots, 2n$, leaving the $n$ people $1, 3, 5, \ldots, 2n - 1$, with the count resuming at person 1. Relabeling the survivor list $1, 3, \ldots, 2n-1$ as $1, 2, \ldots, n$ gives exactly the original problem with $n$ people, so the survivor is the $(2J(n) - 1)$-st person in the list, that is,
$$J(2n) = 2J(n) - 1.$$

For $2n + 1$ people, the first pass eliminates $2, 4, \ldots, 2n$, leaving $1, 3, \ldots, 2n+1$. After person $2n$ is eliminated, the next count starts at person $2n+1$, which is skipped, so person 1 is treated as the second member of the reduced circle. Relabeling $2n+1, 1, 3, \ldots, 2n-1$ as $1, 2, \ldots, n+1$ again gives the original problem with $n$ people, and the survivor is the $(2J(n) + 1)$-st person in the list, so
$$J(2n+1) = 2J(n) + 1.$$
Finally $J(1) = 1$.
