---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q149"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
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

48. Can you find a formula or rule for the $n$th term of a sequence related to the prime numbers or prime factorizations so that the initial terms of the sequence have these values?

a) $2, 2, 3, 5, 5, 7, 7, 11, 11, 11, 11, 13, 13, \ldots$

b) $0, 1, 2, 2, 3, 3, 4, 4, 4, 4, 5, 5, 6, 6, \ldots$

c) $1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, \ldots$

d) $1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0, -1, 1, 1, \ldots$

e) $1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, \ldots$

f) $4, 9, 25, 49, 121, 169, 289, 361, 529, 841, 961, 1369, \ldots$

## Hint

Each sequence is a familiar arithmetic function of $n$ evaluated in order.

## Solution

a) $a_n$ is the smallest prime greater than or equal to $n$.

b) $a_n$ is the number of primes not exceeding $n$, that is, $\pi(n)$.

c) $a_n = 1$ if $n$ is composite or $n = 1$, else $0$: the complement of the prime indicator.

d) $a_n = \mu(n)$, the Möbius function: $\mu(n) = 0$ if $n$ is divisible by a square, otherwise $(-1)^k$ where $k$ is the number of distinct prime factors.

e) $a_n = 1$ if $n$ is a prime power (or $n = 1$), else $0$.

f) $a_n$ is the $n$th square of a prime: $p_n^2$ for $p_n = 2, 3, 5, 7, \ldots$
