---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q148"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 47
question_label: "47"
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

47. Can you find a formula or rule for the $n$th term of a sequence related to the prime numbers or prime factorizations so that the initial terms of the sequence have these values?

a) $0, 1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, \ldots$

b) $1, 2, 3, 2, 5, 2, 7, 2, 3, 2, 11, 2, 13, 2, \ldots$

c) $1, 2, 2, 3, 2, 4, 2, 4, 3, 4, 2, 6, 2, 4, \ldots$

d) $1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, \ldots$

e) $1, 2, 3, 3, 5, 5, 7, 7, 7, 7, 11, 11, 13, 13, \ldots$

f) $1, 2, 6, 30, 210, 2310, 30030, 510510, 9699690, 223092870, \ldots$

## Hint

Compare each list with a familiar arithmetic function of $n$.

## Solution

a) $a_n = 1$ if $n$ is prime, else $0$.

b) $a_n$ is the least prime factor of $n$, with $a_1 = 1$.

c) $a_n$ is the number of positive divisors of $n$: $d(n) = \prod (e_i + 1)$ for $n = \prod p_i^{e_i}$.

d) $a_n = 1$ if $n$ is squarefree, else $0$ (that is, $\mu(n)^2$, where $\mu$ is the Möbius function).

e) $a_n$ is the largest prime not exceeding $n$, with $a_1 = 1$.

f) $a_n = p_1 p_2 \cdots p_{n-1}$ is the product of the first $n-1$ primes (a primorial), with $a_1 = 1$.
