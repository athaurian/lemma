---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q134"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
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

33. Use the Euclidean algorithm to find

a) $\gcd(12, 18)$.

b) $\gcd(111, 201)$.

c) $\gcd(1001, 1331)$.

d) $\gcd(12345, 54321)$.

e) $\gcd(1000, 5040)$.

f) $\gcd(9888, 6060)$.

## Hint

Repeat the division step until the remainder is 0. The last nonzero remainder is the gcd.

## Solution

a) $18 = 1 \cdot 12 + 6$, $12 = 2 \cdot 6 + 0$, so $\gcd(12,18) = 6$.

b) $201 = 1 \cdot 111 + 90$, $111 = 1 \cdot 90 + 21$, $90 = 4 \cdot 21 + 6$, $21 = 3 \cdot 6 + 3$, $6 = 2 \cdot 3 + 0$, so $\gcd(111,201) = 3$.

c) $1331 = 1 \cdot 1001 + 330$, $1001 = 3 \cdot 330 + 11$, $330 = 30 \cdot 11 + 0$, so $\gcd(1001,1331) = 11$.

d) $54321 = 4 \cdot 12345 + 4941$, $12345 = 2 \cdot 4941 + 2463$, $4941 = 2 \cdot 2463 + 15$, $2463 = 164 \cdot 15 + 3$, $15 = 5 \cdot 3 + 0$, so $\gcd(12345,54321) = 3$.

e) $5040 = 5 \cdot 1000 + 40$, $1000 = 25 \cdot 40 + 0$, so $\gcd(1000,5040) = 40$.

f) $9888 = 1 \cdot 6060 + 3828$, $6060 = 1 \cdot 3828 + 2232$, $3828 = 1 \cdot 2232 + 1596$, $2232 = 1 \cdot 1596 + 636$, $1596 = 2 \cdot 636 + 324$, $636 = 1 \cdot 324 + 312$, $324 = 1 \cdot 312 + 12$, $312 = 26 \cdot 12 + 0$, so $\gcd(9888,6060) = 12$.
