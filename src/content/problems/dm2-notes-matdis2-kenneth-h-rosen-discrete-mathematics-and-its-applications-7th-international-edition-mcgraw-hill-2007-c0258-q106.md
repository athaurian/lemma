---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q106"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q106.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 293)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Find the prime factorization of $10!$.

## Hint

Count the occurrences of each prime among the factors $1, 2, \ldots, 10$.

## Solution

$10! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \cdot 7 \cdot 8 \cdot 9 \cdot 10$. Collecting:

- The prime 2 occurs in 2, 4, 6, 8, 10 with total exponent $1 + 2 + 1 + 3 + 1 = 8$.
- The prime 3 occurs in 3, 6, 9 with total exponent $1 + 1 + 2 = 4$.
- The prime 5 occurs in 5 and 10 with total exponent 2.
- The prime 7 occurs once.

Hence
$$10! = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7.$$
