---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q025"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q025.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Find the integer $a$ such that

a) $a \equiv -15 \pmod{27}$ and $-26 \le a \le 0$.

b) $a \equiv 24 \pmod{31}$ and $-15 \le a \le 15$.

c) $a \equiv 99 \pmod{41}$ and $100 \le a \le 140$.

## Hint

Reduce each residue modulo $m$ first, then shift by a multiple of $m$ into the given interval.

## Solution

a) $-15 \equiv 12 \pmod{27}$, and $12 - 27 = -15$ lies in $[-26, 0]$, hence $a = -15$.

b) $24 \pmod{31}$ is standard, and $24 - 31 = -7$ lies in $[-15, 15]$, hence $a = -7$.

c) $99 \equiv 17 \pmod{41}$, and $17 + 3 \cdot 41 = 140$ lies in $[100, 140]$, hence $a = 140$.
