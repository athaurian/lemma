---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q133"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 32
question_label: "32"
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

32. Use the Euclidean algorithm to find

a) $\gcd(1, 5)$.

b) $\gcd(100, 101)$.

c) $\gcd(123, 277)$.

d) $\gcd(1529, 14039)$.

e) $\gcd(1529, 14038)$.

f) $\gcd(11111, 111111)$.

## Hint

Apply $a = qb + r$ repeatedly, replacing $(a, b)$ by $(b, r)$ until the remainder is 0.

## Solution

a) $5 = 5 \cdot 1 + 0$, so $\gcd(1,5) = 1$.

b) $101 = 1 \cdot 100 + 1$, $100 = 100 \cdot 1 + 0$, so $\gcd(100,101) = 1$.

c) $277 = 2 \cdot 123 + 31$, $123 = 3 \cdot 31 + 30$, $31 = 1 \cdot 30 + 1$, $30 = 30 \cdot 1 + 0$, so $\gcd(123,277) = 1$.

d) $14039 = 9 \cdot 1529 + 278$, $1529 = 5 \cdot 278 + 139$, $278 = 2 \cdot 139 + 0$, so $\gcd(1529,14039) = 139$.

e) $14038 = 9 \cdot 1529 + 277$, $1529 = 5 \cdot 277 + 144$, $277 = 1 \cdot 144 + 133$, $144 = 1 \cdot 133 + 11$, $133 = 12 \cdot 11 + 1$, $11 = 11 \cdot 1 + 0$, so $\gcd(1529,14038) = 1$.

f) $111111 = 10 \cdot 11111 + 1$, $11111 = 11111 \cdot 1 + 0$, so $\gcd(11111,111111) = 1$.
