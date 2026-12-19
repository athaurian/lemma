---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q111"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 10
question_label: "10"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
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

10. Show that if $2^m + 1$ is an odd prime, then $m = 2^n$ for some nonnegative integer $n$. [Hint: First show that the polynomial identity $x^m + 1 = (x^k + 1)(x^{k(t-1)} - x^{k(t-2)} + \cdots - x^k + 1)$ holds, where $m = kt$ and $t$ is odd.]

## Hint

If $m$ has an odd factor $t > 1$, factor $2^m + 1$ as $(2^k + 1)(\cdots)$ and conclude that it is composite.

## Solution

Suppose $m$ has an odd divisor $t > 1$, say $m = kt$ with $t$ odd. With $x = 2^k$,
$$2^m + 1 = x^t + 1 = (x + 1)(x^{t-1} - x^{t-2} + \cdots - x + 1)$$
by Exercise 9. The factor $x + 1 = 2^k + 1$ satisfies $1 < 2^k + 1 < 2^m + 1$, hence $2^m + 1$ is composite, contradicting that it is prime.

Therefore $m$ has no odd divisor greater than 1, that is, $m = 2^n$ for some $n \ge 0$. (The case $m = 0$ corresponds to $2^0 + 1 = 2$, which is prime, and $m = 2^0 = 1$ gives $2^1 + 1 = 3$.)
