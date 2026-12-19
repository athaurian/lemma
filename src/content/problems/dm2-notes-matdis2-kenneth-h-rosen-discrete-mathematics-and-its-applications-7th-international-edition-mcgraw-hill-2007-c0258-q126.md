---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q126"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q126.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. What are the greatest common divisors of these pairs of integers?

a) $3^7 \cdot 5^3 \cdot 7^3$, $2^{11} \cdot 3^5 \cdot 5^9$

b) $11 \cdot 13 \cdot 17$, $2^9 \cdot 3^7 \cdot 5^5 \cdot 7^3$

c) $23^{31}$, $23^{17}$

d) $41 \cdot 43 \cdot 53$, $41 \cdot 43 \cdot 53$

e) $3^{13} \cdot 5^{17}$, $2^{12} \cdot 7^{21}$

f) 1111, 0

## Hint

Take common primes to the smaller exponent, and use $\gcd(n, 0) = n$.

## Solution

a) $3^5 \cdot 5^3 = 30375$.

b) 1, since the two numbers share no prime.

c) $23^{17}$.

d) $41 \cdot 43 \cdot 53 = 93439$.

e) 1, since the two numbers share no prime.

f) 1111, since every integer divides 0.
