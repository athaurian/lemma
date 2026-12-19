---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q096"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 49
question_label: "49"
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

49. Describe an algorithm that finds the Cantor expansion of an integer.

## Hint

The digit $a_i$ satisfies $a_i \le i$, so the expansion can be read off by repeated division by $2, 3, 4, \ldots$

## Solution

Because $n = a_1 1! + a_2 2! + \cdots + a_n n! = a_1 + 2(a_2 + 3(a_3 + \cdots))$, the digits are the successive remainders on division by increasing bases:

    procedure Cantor(n: positive integer)
      m := n
      i := 1
      while m > 0
        a_i := m mod (i + 1)
        m := m div (i + 1)
        i := i + 1
      return (a_{i-1}, ..., a_1)

The invariant is $n = a_1 1! + \cdots + a_{i-1}(i-1)! + m \cdot i!$, maintained because $i! \cdot (i+1) = (i+1)!$. The loop terminates since $m$ strictly decreases.
