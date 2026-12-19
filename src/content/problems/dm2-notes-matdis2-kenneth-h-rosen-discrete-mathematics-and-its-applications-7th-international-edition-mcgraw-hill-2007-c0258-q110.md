---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q110"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 9
question_label: "9"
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

9. Show that $a^m + 1$ is composite if $a$ and $m$ are integers greater than 1 and $m$ is odd. [Hint: Show that $x + 1$ is a factor of the polynomial $x^m + 1$ if $m$ is odd.]

## Hint

For odd $m$, $x^m + 1 = (x + 1)(x^{m-1} - x^{m-2} + \cdots - x + 1)$.

## Solution

For odd $m$,
$$x^m + 1 = (x + 1)(x^{m-1} - x^{m-2} + \cdots - x + 1),$$
since the product telescopes: $(x+1)(x^{m-1} - x^{m-2} + \cdots - x + 1) = x^m + 1$.

Substituting $x = a$ shows that $a + 1$ divides $a^m + 1$. Since $a > 1$, we have $1 < a + 1 < a^m + 1$, hence $a^m + 1$ is composite.
