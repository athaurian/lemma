---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q024"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q024.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Find the integer $a$ such that

a) $a \equiv 43 \pmod{23}$ and $-22 \le a \le 0$.

b) $a \equiv 17 \pmod{29}$ and $-14 \le a \le 14$.

c) $a \equiv -11 \pmod{21}$ and $90 \le a \le 110$.

## Hint

First reduce the residue to the standard range $0$ to $m-1$, then add or subtract the unique multiple of $m$ that lands in the required interval.

## Solution

a) $43 \equiv 20 \pmod{23}$, and $20 - 23 = -3$ lies in $[-22, 0]$, hence $a = -3$.

b) $17 \pmod{29}$ is already standard, and $17 - 29 = -12$ lies in $[-14, 14]$, hence $a = -12$.

c) $-11 \equiv 10 \pmod{21}$, and $10 + 4 \cdot 21 = 94$ lies in $[90, 110]$, hence $a = 94$.
