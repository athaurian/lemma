---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q114"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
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

13. Prove or disprove that there are three consecutive odd positive integers that are primes, that is, odd primes of the form $p$, $p + 2$, and $p + 4$.

## Hint

Among $p$, $p+2$, $p+4$ one is divisible by 3.

## Solution

The statement is true, with exactly one example: $3, 5, 7$.

Indeed, for any integer $p$, the three numbers $p$, $p+2$, $p+4$ represent three consecutive residues modulo 3 (they are $p$, $p+2 \equiv p-1$, $p+4 \equiv p+1$), so exactly one of them is divisible by 3.

If all three are prime, the multiple of 3 must equal 3 itself. If $p = 3$, the triple is $3, 5, 7$, all prime. If $p > 3$, then $p$, $p+2$, or $p+4$ is a multiple of 3 larger than 3, hence composite. Therefore $3, 5, 7$ is the only such triple.
