---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q34"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 34
question_label: "Exercise 34"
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

Use the values you found in Exercise 33 to conjecture a formula for $J(n)$. [Hint: Write $n = 2^m + k$, where $m$ is a nonnegative integer and $k$ is a nonnegative integer less than $2^m$.]

## Hint

The values restart at 1 whenever $n$ is a power of 2, then increase by 2.

## Solution

The table suggests that $J(n)$ depends on the excess of $n$ over the largest power of 2 not exceeding it. Writing $n = 2^m + k$ with $0 \le k < 2^m$,
$$J(n) = 2k + 1 = 2(n - 2^m) + 1.$$
For example $J(13) = J(8 + 5) = 2 \cdot 5 + 1 = 11$, which matches Exercise 33.
