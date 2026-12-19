---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q191"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

41. Show that if $p$ is an odd prime, then every divisor of the Mersenne number $2^p - 1$ is of the form $2kp + 1$, where $k$ is a nonnegative integer. [Hint: Use Fermat's little theorem and Exercise 37 of Section 4.3.]

## Hint

If a prime $q$ divides $2^p - 1$, the order of 2 modulo $q$ divides $p$ and also divides $q - 1$.

## Solution

Let $q$ be a prime divisor of $2^p - 1$. Then $2^p \equiv 1 \pmod q$, so the multiplicative order $d$ of 2 modulo $q$ divides $p$. Since $p$ is prime and $d \neq 1$ (as $q$ does not divide $2 - 1 = 1$), we get $d = p$.

By Fermat's little theorem, $2^{q-1} \equiv 1 \pmod q$ (when $q$ is odd), so $d = p$ divides $q - 1$, say $q - 1 = kp$, that is, $q = kp + 1$. Since $q$ is odd, $q - 1$ is even, and $p$ is odd, so $k$ must be even, say $k = 2k'$, giving $q = 2k'p + 1$.

Any divisor $D$ of $2^p - 1$ is a product of such primes (and of powers of them). A product of numbers each congruent to 1 modulo $2p$ is again congruent to 1 modulo $2p$, hence $D = 2kp + 1$ for some nonnegative integer $k$.

(For $q = 2$: $2 \nmid 2^p - 1$ because $2^p - 1$ is odd, so $q$ is odd.)
