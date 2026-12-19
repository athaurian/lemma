---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 1
question_label: "Exercise 1"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 531)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to verify the formula derived in Example 2 for the number of moves required to complete the Tower of Hanoi puzzle.

## Hint

Example 2 derives $H_n = 2^n - 1$ for the Tower of Hanoi, where $H_n = 2H_{n-1} + 1$. Induct on $n$.

## Solution

We prove $H_n = 2^n - 1$ for all $n \ge 1$.

Base case: $H_1 = 1 = 2^1 - 1$.

Inductive step: assume $H_k = 2^k - 1$. The recurrence from Example 2 is $H_{k+1} = 2H_k + 1$, so
$$H_{k+1} = 2(2^k - 1) + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1.$$
By the principle of mathematical induction, $H_n = 2^n - 1$ for every positive integer $n$.
