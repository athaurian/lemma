---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q147"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q147.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

46. Find the smallest positive integer with exactly $n$ different positive factors when $n$ is

a) 3.

b) 4.

c) 5.

d) 6.

e) 10.

## Hint

If $m = p_1^{e_1} \cdots p_k^{e_k}$, then the number of positive divisors is $(e_1 + 1)(e_2 + 1) \cdots (e_k + 1)$. Use the smallest primes for the largest exponents.

## Solution

a) $n = 3$: a prime squared, smallest $2^2 = 4$.

b) $n = 4$: either $p^3$ or $pq$, smallest $2 \cdot 3 = 6$.

c) $n = 5$: $p^4$, smallest $2^4 = 16$.

d) $n = 6$: $p^5$ or $p^2 q$, smallest $2^2 \cdot 3 = 12$.

e) $n = 10$: $p^9$ or $p^4 q$, smallest $2^4 \cdot 3 = 48$.
