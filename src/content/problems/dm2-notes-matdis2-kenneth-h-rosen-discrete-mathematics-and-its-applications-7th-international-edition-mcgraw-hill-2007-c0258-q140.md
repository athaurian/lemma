---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q140"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q140.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. Using the method followed in Example 17, express the greatest common divisor of each of these pairs of integers as a linear combination of these integers.

a) 10, 11

b) 21, 44

c) 36, 48

d) 34, 55

e) 117, 213

f) 0, 223

g) 123, 2347

h) 3454, 4666

i) 9999, 11111

## Hint

Run the Euclidean algorithm, then substitute the remainders back from the last equation to the first (Bézout coefficients).

## Solution

a) $\gcd(10,11) = 1 = -1 \cdot 10 + 1 \cdot 11$.

b) $\gcd(21,44) = 1 = 21 \cdot 21 - 10 \cdot 44$.

c) $\gcd(36,48) = 12 = -1 \cdot 36 + 1 \cdot 48$.

d) $\gcd(34,55) = 1 = -21 \cdot 34 + 13 \cdot 55$.

e) $\gcd(117,213) = 3 = -20 \cdot 117 + 11 \cdot 213$.

f) $\gcd(0,223) = 223 = 0 \cdot 0 + 1 \cdot 223$.

g) $\gcd(123,2347) = 1 = -706 \cdot 123 + 37 \cdot 2347$.

h) $\gcd(3454,4666) = 2 = 1128 \cdot 3454 - 835 \cdot 4666$.

i) $\gcd(9999,11111) = 1 = 2468 \cdot 9999 - 2221 \cdot 11111$.

For example, for (d): $55 = 34 + 21$, $34 = 21 + 13$, $21 = 13 + 8$, $13 = 8 + 5$, $8 = 5 + 3$, $5 = 3 + 2$, $3 = 2 + 1$, and back-substitution gives $1 = 13 \cdot 55 - 21 \cdot 34$.
