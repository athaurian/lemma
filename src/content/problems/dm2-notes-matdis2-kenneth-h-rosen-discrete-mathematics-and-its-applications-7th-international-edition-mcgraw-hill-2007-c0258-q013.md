---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q013"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q013.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

13. Suppose that $a$ and $b$ are integers, $a \equiv 4 \pmod{13}$, and $b \equiv 9 \pmod{13}$. Find the integer $c$ with $0 \le c \le 12$ such that

a) $c \equiv 9a \pmod{13}$.

b) $c \equiv 11b \pmod{13}$.

c) $c \equiv a + b \pmod{13}$.

d) $c \equiv 2a + 3b \pmod{13}$.

e) $c \equiv a^2 + b^2 \pmod{13}$.

f) $c \equiv a^3 - b^3 \pmod{13}$.

## Hint

Replace $a$ by 4 and $b$ by 9, compute the value, then reduce modulo 13. Congruences are preserved by the arithmetic operations and by taking powers.

## Solution

a) $9a \equiv 9 \cdot 4 = 36 \equiv 10 \pmod{13}$.

b) $11b \equiv 11 \cdot 9 = 99 \equiv 8 \pmod{13}$.

c) $a + b \equiv 4 + 9 = 13 \equiv 0 \pmod{13}$.

d) $2a + 3b \equiv 8 + 27 = 35 \equiv 9 \pmod{13}$.

e) $a^2 + b^2 \equiv 16 + 81 = 97 \equiv 6 \pmod{13}$.

f) $a^3 - b^3 \equiv 64 - 729 = -665 \equiv 11 \pmod{13}$.
