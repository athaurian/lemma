---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q124"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 23
question_label: "23"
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

23. What is the value of $\varphi(p^k)$ when $p$ is prime and $k$ is a positive integer?

## Hint

Count the multiples of $p$ among $1, \ldots, p^k$.

## Solution

Among the integers $1, \ldots, p^k$, exactly $p^{k-1}$ are divisible by $p$, namely $p, 2p, \ldots, p^{k-1} \cdot p$, and every other integer is relatively prime to $p^k$ (its only prime divisor is $p$). Hence
$$\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1).$$
