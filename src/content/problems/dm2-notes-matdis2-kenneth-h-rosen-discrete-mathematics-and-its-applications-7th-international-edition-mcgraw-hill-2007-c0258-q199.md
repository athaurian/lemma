---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q199"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 49
question_label: "49"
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

49. a) Use Exercise 48 to show that every integer of the form $(6m + 1)(12m + 1)(18m + 1)$, where $m$ is a positive integer and $6m + 1$, $12m + 1$, and $18m + 1$ are all primes, is a Carmichael number.

b) Use part (a) to show that 172,947,529 is a Carmichael number.

## Hint

For (a), check that $n - 1$ is divisible by each of the three numbers $6m$, $12m$ and $18m$. For (b), find $m$ with $n = (6m+1)(12m+1)(18m+1)$.

## Solution

a) Let $n = (6m+1)(12m+1)(18m+1) = (A+1)(B+1)(C+1)$ with $A = 6m$, $B = 12m$, $C = 18m$. Expanding,
$$n - 1 = ABC + AB + AC + BC + A + B + C.$$
Every term is divisible by $A = 6m$ (as $B$ and $C$ are multiples of $A$), hence $6m \mid n - 1$. Similarly every term is divisible by $B$ (as $C$ is a multiple of $B$ and $A + C = 24m = 2B$), so $12m \mid n-1$, and every term is divisible by $C$ (as $A + B = 18m = C$), so $18m \mid n - 1$. By Exercise 48, $n$ is a Carmichael number.

b) $172{,}947{,}529 = 307 \cdot 613 \cdot 919$ with $m = 51$, and all three factors are prime. The factors match the pattern:

- $307 = 6 \cdot 51 + 1$
- $613 = 12 \cdot 51 + 1$
- $919 = 18 \cdot 51 + 1$

By part (a), 172,947,529 is a Carmichael number.
