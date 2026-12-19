---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q042"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 42
question_label: "42"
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

42. Show that $Z_m$ with addition modulo $m$, where $m \ge 2$ is an integer, satisfies the closure, associative, and commutative properties, $0$ is an additive identity, and for every nonzero $a \in Z_m$, $m - a$ is an inverse of $a$ modulo $m$.

## Hint

Work with representatives in $\{0, 1, \ldots, m-1\}$ and translate equations in $Z_m$ into congruences modulo $m$ in the integers.

## Solution

Write $a +_m b$ for $(a + b) \bmod m$.

Closure: $a +_m b$ is a remainder modulo $m$, hence lies in $Z_m = \{0, 1, \ldots, m-1\}$.

Associativity: in the integers $(a + b) + c = a + (b + c)$, and congruent integers have the same remainder modulo $m$, hence $(a +_m b) +_m c = a +_m (b +_m c)$.

Commutativity: $a + b = b + a$ in the integers, hence $a +_m b = b +_m a$.

Identity: $a +_m 0 = a \bmod m = a$ for every $a \in Z_m$.

Inverses: if $a \in Z_m$ with $a \neq 0$, then $m - a \in \{1, \ldots, m-1\} \subseteq Z_m$ and $a + (m - a) = m \equiv 0 \pmod m$, hence $a +_m (m - a) = 0$.
