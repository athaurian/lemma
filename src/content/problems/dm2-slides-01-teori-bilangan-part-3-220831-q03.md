---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 12)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Carilah solusi dari kongruensi linear:
$$3x \equiv 4 \pmod 7.$$

## Hint

Multiply both sides by the inverse of $3$ modulo $7$, which is $-2$ from the previous example.

## Solution

Since $\gcd(3,7)=1$, $3$ has an inverse modulo $7$, namely $-2$, because $3\cdot(-2) = -6 \equiv 1 \pmod 7$. Multiplying both sides of $3x \equiv 4$ by $-2$ gives
$$x \equiv (-2)\cdot 4 = -8 \pmod 7.$$
Every solution is $x = -8 + 7k$ with $k$ an integer. The unique solution with $0 \le x < 7$ is $-8 \bmod 7 = 6$, so
$$\boxed{x \equiv 6 \pmod 7}.$$
The solutions are $\dots, -15, -8, -1, 6, 13, 20, \dots$

