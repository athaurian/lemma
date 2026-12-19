---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q119"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 18
question_label: "18"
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

18. We call a positive integer perfect if it equals the sum of its positive divisors other than itself.

a) Show that 6 and 28 are perfect.

b) Show that $2^{p-1}(2^p - 1)$ is a perfect number when $2^p - 1$ is prime.

## Hint

For (b), list the divisors of $2^{p-1} q$ with $q = 2^p - 1$ prime: they are $1, 2, \ldots, 2^{p-1}$ and $q, 2q, \ldots, 2^{p-2}q$.

## Solution

a) The proper divisors of 6 are 1, 2, 3 and $1 + 2 + 3 = 6$. The proper divisors of 28 are 1, 2, 4, 7, 14 and $1 + 2 + 4 + 7 + 14 = 28$.

b) Let $q = 2^p - 1$ be prime and $N = 2^{p-1} q$. The divisors of $N$ are the powers $2^i$ and the products $2^i q$, for $0 \le i \le p-1$. Their sum, excluding $N = 2^{p-1}q$ itself, is
$$\left( \sum_{i=0}^{p-1} 2^i \right) + q \left( \sum_{i=0}^{p-2} 2^i \right) = (2^p - 1) + q (2^{p-1} - 1) = q + q(2^{p-1} - 1) = q \cdot 2^{p-1} = N.$$
Hence $N$ equals the sum of its proper divisors, so $N$ is perfect.
