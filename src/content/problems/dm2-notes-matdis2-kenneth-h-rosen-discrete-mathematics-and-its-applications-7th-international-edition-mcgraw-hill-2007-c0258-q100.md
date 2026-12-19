---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q100"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 53
question_label: "53"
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

53. Describe an algorithm for finding the difference of two binary expansions.

## Hint

Subtract column by column from the right, borrowing 2 from the next nonzero position to the left.

## Solution

For nonnegative integers $a \ge b$ with $n$ bits each:

    procedure BinarySubtract(a, b: n-bit binary expansions, a >= b)
      borrow := 0
      for i := 0 to n - 1
        s := a_i - b_i - borrow
        if s < 0
          s := s + 2
          borrow := 1
        else
          borrow := 0
        c_i := s
      return c

The invariant is that after processing positions $0, \ldots, i-1$, the bits $c_0, \ldots, c_{i-1}$ together with the borrow satisfy $a = b + \text{borrow} \cdot 2^i + \sum_{j<i} c_j 2^j$. Since $a \ge b$, the final borrow is 0. If $a < b$, the same procedure yields the two's complement pattern of a negative result, and a sign must be handled separately.
