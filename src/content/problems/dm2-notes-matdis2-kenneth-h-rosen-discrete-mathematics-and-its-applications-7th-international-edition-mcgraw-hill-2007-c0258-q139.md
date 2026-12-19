---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q139"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 38
question_label: "38"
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

38. Use Exercise 37 to show that the integers $2^{35} - 1$, $2^{34} - 1$, $2^{33} - 1$, $2^{31} - 1$, $2^{29} - 1$, and $2^{23} - 1$ are pairwise relatively prime.

## Hint

It suffices that the exponents are pairwise relatively prime.

## Solution

The exponents are $35 = 5 \cdot 7$, $34 = 2 \cdot 17$, $33 = 3 \cdot 11$, $31$, $29$, $23$. Every two of them are relatively prime: the primes involved are 2, 3, 5, 7, 11, 17, 23, 29, 31, and no prime appears in two of the numbers.

By Exercise 37, for any two of them,
$$\gcd(2^a - 1, 2^b - 1) = 2^{\gcd(a,b)} - 1 = 2^1 - 1 = 1.$$
Hence the six integers are pairwise relatively prime.
