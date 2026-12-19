---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q108"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 7
question_label: "7"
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

7. Express in pseudocode the trial division algorithm for determining whether an integer is prime.

## Hint

The text tries every divisor up to the square root.

## Solution

    procedure is_prime(n: integer > 1)
      d := 2
      while d * d <= n
        if n mod d = 0 then return false
        d := d + 1
      return true

The loop only needs $d \le \lfloor \sqrt{n} \rfloor$: if $n = ab$ with $a \le b$, then $a \le \sqrt{n}$, so a divisor is found by the time $d$ reaches $\sqrt{n}$. Skipping even $d$ after checking 2 halves the work.
