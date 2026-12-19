---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q120"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 19
question_label: "19"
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

19. Show that if $2^n - 1$ is prime, then $n$ is prime. [Hint: Use the identity $2^{ab} - 1 = (2^a - 1) \cdot (2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1)$.]

## Hint

If $n = ab$ with $a, b > 1$, then $2^a - 1$ is a proper divisor of $2^n - 1$.

## Solution

Suppose $n$ is composite, $n = ab$ with $a, b > 1$. By the identity,
$$2^n - 1 = 2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + 2^{a(b-2)} + \cdots + 2^a + 1).$$
Here $1 < 2^a - 1 < 2^n - 1$, so $2^n - 1$ has a proper divisor and is not prime. Taking the contrapositive, if $2^n - 1$ is prime, then $n$ is prime. (Note $n = 1$ gives $2^1 - 1 = 1$, which is not prime.)
