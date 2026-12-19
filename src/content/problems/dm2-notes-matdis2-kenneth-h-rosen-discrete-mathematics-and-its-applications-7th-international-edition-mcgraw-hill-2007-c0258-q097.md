---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q097"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. Describe an algorithm to add two integers from their Cantor expansions.

## Hint

Add digit by digit from the least significant position, where the digit at position $i$ is allowed to be at most $i$.

## Solution

If $n = \sum_i a_i i!$ and $n' = \sum_i b_i i!$, add from $i = 1$ upward with a carry:

    procedure CantorAdd(a, b: Cantor digits, max index k)
      carry := 0
      for i := 1 to k + 1
        s := a_i + b_i + carry
        c_i := s mod (i + 1)
        carry := s div (i + 1)
      return c

The digit at position $i$ must lie between 0 and $i$, and $a_i + b_i + carry \le i + i + 1 = 2i + 1 < 2(i+1)$, so the carry is always 0 or 1. The invariant is $\sum_{j<i} c_j j! + \text{carry} \cdot i! = \sum_{j<i} (a_j + b_j) j!$ at each step, hence the final digits represent $n + n'$.
