---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q150"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

49. Prove that the product of any three consecutive integers is divisible by 6.

## Hint

Among three consecutive integers one is divisible by 3 and at least one is even.

## Solution

Let the integers be $n$, $n+1$, $n+2$.

Among any three consecutive integers exactly one is divisible by 3, so 3 divides the product. At least one of the three is even, so 2 divides the product. Since $\gcd(2,3) = 1$, 6 divides the product.

Equivalently, the product equals $6 \binom{n+2}{3}$, a multiple of 6.
