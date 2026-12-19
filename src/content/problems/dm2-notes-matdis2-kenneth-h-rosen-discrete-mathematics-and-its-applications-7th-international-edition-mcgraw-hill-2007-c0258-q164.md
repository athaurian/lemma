---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q164"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q164.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Find the solutions of the congruence $12x^2 + 25x \equiv 10 \pmod{11}$. [Hint: Show the congruence is equivalence to the congruence $12x^2 + 25x + 12 \equiv 0 \pmod{11}$. Factor the left-hand side of the congruence; show that a solution of the quadratic congruence is a solution of one of two different linear congruences.]

## Hint

$12x^2 + 25x + 12 = (3x + 4)(4x + 3)$, and 11 is prime.

## Solution

Since $10 \equiv -12 \pmod{11}$, the congruence is equivalent to
$$12x^2 + 25x + 12 \equiv 0 \pmod{11}.$$
The left side factors:
$$12x^2 + 25x + 12 = (3x + 4)(4x + 3).$$
Because 11 is prime, one factor must be $0$ modulo 11:
$$3x + 4 \equiv 0 \pmod{11} \quad \text{or} \quad 4x + 3 \equiv 0 \pmod{11}.$$
First: $3x \equiv 7$, and with inverse 4 of 3: $x \equiv 28 \equiv 6 \pmod{11}$.
Second: $4x \equiv 8$, and with inverse 3 of 4: $x \equiv 24 \equiv 2 \pmod{11}$.

Hence $x \equiv 2$ or $x \equiv 6 \pmod{11}$, and both check.
