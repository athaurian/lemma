---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q112"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 11
question_label: "11"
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

11. Show that $\log_2 3$ is an irrational number. Recall that an irrational number is a real number $x$ that cannot be written as the ratio of two integers.

## Hint

Suppose $\log_2 3 = p/q$ and raise 2 to both sides.

## Solution

Since $3 > 1$, $\log_2 3 > 0$. Suppose $\log_2 3 = p/q$ with positive integers $p, q$. Then
$$2^{p/q} = 3,$$
and raising both sides to the power $q$ gives $2^p = 3^q$.

This is impossible: the left side is even (a positive power of 2) while the right side is odd (a power of 3). Equivalently, unique prime factorization would require the same primes on both sides. Hence $\log_2 3$ is irrational.
