---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q037"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. Find counterexamples to each of these statements about congruences.

a) If $ac \equiv bc \pmod m$, where $a$, $b$, $c$, and $m$ are integers with $m \ge 2$, then $a \equiv b \pmod m$.

b) If $a \equiv b \pmod m$ and $c \equiv d \pmod m$, where $a$, $b$, $c$, $d$, and $m$ are integers with $c$ and $d$ positive and $m \ge 2$, then $a^c \equiv b^d \pmod m$.

## Hint

For (a), cancel a factor that shares a divisor with the modulus. For (b), keep the bases congruent but choose exponents that are congruent yet differ by the modulus.

## Solution

a) Take $m = 4$, $a = 1$, $b = 3$, $c = 2$. Then $ac = 2$ and $bc = 6$, and $2 \equiv 6 \pmod 4$, but $1 \not\equiv 3 \pmod 4$.

b) Take $m = 3$, $a = 2$, $b = 5$, $c = 2$, $d = 5$. Then $a \equiv b \pmod 3$ and $c \equiv d \pmod 3$, but $a^c = 4 \equiv 1 \pmod 3$ while $b^d = 3125 \equiv 2 \pmod 3$.
