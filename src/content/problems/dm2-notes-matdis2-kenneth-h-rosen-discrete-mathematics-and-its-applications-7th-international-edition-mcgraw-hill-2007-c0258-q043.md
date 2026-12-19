---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q043"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 43
question_label: "43"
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

43. Show that $Z_m$ with multiplication modulo $m$, where $m \ge 2$ is an integer, satisfies the closure, associative, and commutativity properties, and $1$ is a multiplicative identity.

## Hint

Write $a \cdot_m b = (ab) \bmod m$ and reduce each claim to the corresponding integer identity.

## Solution

Write $a \cdot_m b$ for $(ab) \bmod m$.

Closure: $a \cdot_m b$ is a remainder modulo $m$, hence an element of $Z_m$.

Associativity: $(ab)c = a(bc)$ in the integers, and congruent integers have equal remainders, hence $(a \cdot_m b) \cdot_m c = a \cdot_m (b \cdot_m c)$.

Commutativity: $ab = ba$ in the integers, hence $a \cdot_m b = b \cdot_m a$.

Identity: $a \cdot_m 1 = a \bmod m = a$ for every $a \in Z_m$.
