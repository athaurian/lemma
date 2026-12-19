---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q138"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 37
question_label: "37"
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

37. Use Exercise 36 to show that if $a$ and $b$ are positive integers, then $\gcd(2^a - 1, 2^b - 1) = 2^{\gcd(a, b)} - 1$. [Hint: Show that the remainders obtained when the Euclidean algorithm is used to compute $\gcd(2^a - 1, 2^b - 1)$ are of the form $2^r - 1$, where $r$ is a remainder arising when the Euclidean algorithm is used to find $\gcd(a, b)$.]

## Hint

Track the two Euclidean algorithms side by side.

## Solution

Run the Euclidean algorithm on $a$ and $b$:
$$a = q_1 b + r_1, \quad b = q_2 r_1 + r_2, \quad \ldots, \quad r_{k-1} = q_{k+1} r_k + 0,$$
so $r_k = \gcd(a,b)$.

By Exercise 36, the remainder of $2^a - 1$ upon division by $2^b - 1$ is $2^{r_1} - 1$, then the remainder of $2^b - 1$ upon division by $2^{r_1} - 1$ is $2^{r_2} - 1$, and so on. Hence the Euclidean algorithm applied to $2^a - 1$ and $2^b - 1$ produces exactly the remainders $2^{r_1} - 1, 2^{r_2} - 1, \ldots, 2^{r_k} - 1$, followed by 0. The last nonzero remainder is
$$2^{r_k} - 1 = 2^{\gcd(a,b)} - 1.$$
