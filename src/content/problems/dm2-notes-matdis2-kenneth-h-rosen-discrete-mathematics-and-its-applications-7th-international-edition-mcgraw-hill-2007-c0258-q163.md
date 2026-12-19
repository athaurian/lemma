---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q163"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q163.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

13. Find the solutions of the congruence $15x^2 + 19x \equiv 5 \pmod{11}$. [Hint: Show the congruence is equivalent to the congruence $15x^2 + 19x + 6 \equiv 0 \pmod{11}$. Factor the left-hand side of the congruence; show that a solution of the quadratic congruence is a solution of one of the two different linear congruences.]

## Hint

$15x^2 + 19x + 6 = (3x + 2)(5x + 3)$, and 11 is prime.

## Solution

Since $5 \equiv -6 \pmod{11}$, the congruence is equivalent to
$$15x^2 + 19x + 6 \equiv 0 \pmod{11}.$$
The left side factors over the integers:
$$15x^2 + 19x + 6 = (3x + 2)(5x + 3).$$
Because 11 is prime, a product is $0$ modulo 11 only if one factor is:
$$3x + 2 \equiv 0 \pmod{11} \quad \text{or} \quad 5x + 3 \equiv 0 \pmod{11}.$$
First: $3x \equiv 9$, and since the inverse of 3 is 4, $x \equiv 36 \equiv 3 \pmod{11}$.
Second: $5x \equiv 8$, and since the inverse of 5 is 9, $x \equiv 72 \equiv 6 \pmod{11}$.

Hence $x \equiv 3$ or $x \equiv 6 \pmod{11}$, and both check: $15 \cdot 9 + 19 \cdot 3 = 192 \equiv 5$ and $15 \cdot 36 + 19 \cdot 6 = 654 \equiv 5 \pmod{11}$.
