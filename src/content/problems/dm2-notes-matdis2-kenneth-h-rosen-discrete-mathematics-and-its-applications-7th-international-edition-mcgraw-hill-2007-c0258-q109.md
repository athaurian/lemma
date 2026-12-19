---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q109"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 293)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Express in pseudocode the algorithm described in the text for finding the prime factorization of an integer.

## Hint

Repeatedly divide by the smallest divisor that still divides the number.

## Solution

    procedure prime_factorization(n: integer > 1)
      d := 2
      while d * d <= n
        while n mod d = 0
          output d
          n := n div d
        d := d + 1
      if n > 1 then output n

The inner loop removes every copy of the prime $d$. The test $d \cdot d \le n$ can stop the search because a remaining $n > 1$ with no divisor below it is itself prime. The output is the prime factorization with multiplicities.
