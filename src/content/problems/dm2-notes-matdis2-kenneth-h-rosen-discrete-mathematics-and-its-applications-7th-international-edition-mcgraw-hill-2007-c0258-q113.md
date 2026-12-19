---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q113"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 12
question_label: "12"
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

12. Prove that for every positive integer $n$, there are $n$ consecutive composite integers. [Hint: Consider the $n$ consecutive integers starting with $(n + 1)! + 2$.]

## Hint

For $2 \le k \le n+1$, the number $k$ divides both $(n+1)!$ and $k$.

## Solution

Consider the $n$ consecutive integers
$$(n+1)! + 2,\ (n+1)! + 3,\ \ldots,\ (n+1)! + (n+1).$$
For each $k$ with $2 \le k \le n+1$, the number $k$ divides $(n+1)!$ (since $k$ is one of the factors of the factorial), hence $k$ divides $(n+1)! + k$. Moreover $(n+1)! + k > k$, so the number has a proper divisor and is composite. This gives $n$ consecutive composite integers.
