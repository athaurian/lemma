---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q36"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 36
question_label: "Exercise 36"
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
references:
  - kind: problem
    label: "Exercise 34"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q34"
  - kind: problem
    label: "Exercise 35"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q35"
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to prove the formula you conjectured in Exercise 34, making use of the recurrence relation from Exercise 35.

## Hint

Induct on $n$ and split into the cases $n$ even and $n$ odd, writing $n = 2^m + k$.

## Solution

We prove $J(n) = 2k + 1$ for $n = 2^m + k$ with $0 \le k < 2^m$, by strong induction on $n$.

Base case: $n = 1 = 2^0 + 0$, and $J(1) = 1 = 2 \cdot 0 + 1$.

Inductive step: let $n = 2^m + k > 1$ with $0 \le k < 2^m$.

- If $k = 2j$ is even, then $n = 2(2^{m-1} + j)$ with $0 \le j < 2^{m-1}$, so by the recurrence and the induction hypothesis,
$$J(n) = 2J(2^{m-1} + j) - 1 = 2(2j + 1) - 1 = 2(2j) + 1 = 2k + 1.$$
- If $k = 2j + 1$ is odd, then $n = 2(2^{m-1} + j) + 1$, so
$$J(n) = 2J(2^{m-1} + j) + 1 = 2(2j + 1) + 1 = 2k + 1,$$
since $k = 2j + 1$.

By induction, $J(n) = 2k + 1$ for every $n \ge 1$.
