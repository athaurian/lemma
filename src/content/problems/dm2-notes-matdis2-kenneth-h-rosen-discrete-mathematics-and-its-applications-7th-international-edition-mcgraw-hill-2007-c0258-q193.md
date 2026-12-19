---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q193"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q193.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Use Exercise 41 to determine whether $M_{11} = 2^{11} - 1 = 2047$ and $M_{17} = 2^{17} - 1 = 131,071$ are prime.

## Hint

Test divisors of the form $22k + 1$ (up to $\sqrt{2047}$) and $34k + 1$ (up to $\sqrt{131071}$).

## Solution

$M_{11} = 2047$: divisors have the form $22k + 1$. The smallest is $23 = 22 \cdot 1 + 1$, and
$$2047 = 23 \cdot 89,$$
so $M_{11}$ is composite.

$M_{17} = 131071$: divisors have the form $34k + 1$, and $\sqrt{131071} \approx 362$. None of the candidates $35, 69, 103, 137, 171, 205, 239, 273, 307, 341$ divides 131071, hence $M_{17}$ is prime.
