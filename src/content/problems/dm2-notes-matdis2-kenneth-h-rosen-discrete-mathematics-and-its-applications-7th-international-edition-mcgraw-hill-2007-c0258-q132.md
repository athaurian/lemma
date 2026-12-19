---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q132"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 31
question_label: "31"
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

31. Show that if $a$ and $b$ are positive integers, then $ab = \gcd(a, b) \cdot \operatorname{lcm}(a, b)$. [Hint: Use the prime factorizations of $a$ and $b$ and the formulae for $\gcd(a, b)$ and $\operatorname{lcm}(a, b)$ in terms of these factorizations.]

## Hint

Compare exponents of each prime on both sides.

## Solution

Write $a = \prod_p p^{\alpha_p}$ and $b = \prod_p p^{\beta_p}$ with finitely many nonzero exponents. Then
$$\gcd(a,b) = \prod_p p^{\min(\alpha_p, \beta_p)}, \qquad \operatorname{lcm}(a,b) = \prod_p p^{\max(\alpha_p, \beta_p)}.$$
Multiplying,
$$\gcd(a,b) \cdot \operatorname{lcm}(a,b) = \prod_p p^{\min(\alpha_p, \beta_p) + \max(\alpha_p, \beta_p)} = \prod_p p^{\alpha_p + \beta_p} = ab,$$
since for any two numbers $\min + \max = \text{sum}$.
