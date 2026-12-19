---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q137"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 36
question_label: "36"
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

36. Show that if $a$ and $b$ are both positive integers, then $(2^a - 1) \bmod (2^b - 1) = 2^{a \bmod b} - 1$.

## Hint

Write $a = qb + r$ and factor $2^a - 1 = 2^r(2^{qb} - 1) + (2^r - 1)$.

## Solution

Write $a = qb + r$ with $0 \le r < b$. Then
$$2^a - 1 = 2^{qb+r} - 1 = 2^r(2^{qb} - 1) + (2^r - 1).$$
Since $2^b - 1$ divides $(2^b)^q - 1 = 2^{qb} - 1$, the first term is a multiple of $2^b - 1$. Also
$$0 \le 2^r - 1 < 2^b - 1.$$
By the division algorithm (uniqueness of quotient and remainder),
$$(2^a - 1) \bmod (2^b - 1) = 2^r - 1 = 2^{a \bmod b} - 1.$$
