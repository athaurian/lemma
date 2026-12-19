---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q123"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 22
question_label: "22"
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

22. Show that $n$ is prime if and only if $\varphi(n) = n - 1$.

## Hint

If $n$ is composite, it has a prime divisor $p$ with $1 < p < n$ that is not relatively prime to $n$.

## Solution

If $n$ is prime, every integer $1 \le k \le n-1$ is relatively prime to $n$, hence $\varphi(n) = n - 1$.

Conversely, suppose $n > 1$ is composite. Then $n$ has a prime divisor $p$ with $1 < p < n$. The number $p$ is not relatively prime to $n$, so at most $n - 2$ of the numbers $1, \ldots, n-1$ are relatively prime to $n$, that is, $\varphi(n) \le n - 2 < n - 1$.

Therefore $\varphi(n) = n - 1$ forces $n$ to be prime (for $n = 1$, $\varphi(1) = 1 \neq 0 = 1 - 1$).
