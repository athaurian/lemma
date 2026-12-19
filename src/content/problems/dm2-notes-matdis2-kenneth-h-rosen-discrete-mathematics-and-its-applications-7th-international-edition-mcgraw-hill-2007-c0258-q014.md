---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q014"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q014.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Suppose that $a$ and $b$ are integers, $a \equiv 11 \pmod{19}$, and $b \equiv 3 \pmod{19}$. Find the integer $c$ with $0 \le c \le 18$ such that

a) $c \equiv 13a \pmod{19}$.

b) $c \equiv 8b \pmod{19}$.

c) $c \equiv a - b \pmod{19}$.

d) $c \equiv 7a + 3b \pmod{19}$.

e) $c \equiv 2a^2 + 3b^2 \pmod{19}$.

f) $c \equiv a^3 + 4b^3 \pmod{19}$.

## Hint

Substitute $a = 11$ and $b = 3$, then reduce each result modulo 19.

## Solution

a) $13a \equiv 13 \cdot 11 = 143 \equiv 10 \pmod{19}$.

b) $8b \equiv 8 \cdot 3 = 24 \equiv 5 \pmod{19}$.

c) $a - b \equiv 11 - 3 = 8 \pmod{19}$.

d) $7a + 3b \equiv 77 + 9 = 86 \equiv 10 \pmod{19}$.

e) $2a^2 + 3b^2 \equiv 2 \cdot 121 + 3 \cdot 9 = 242 + 27 = 269 \equiv 3 \pmod{19}$.

f) $a^3 + 4b^3 \equiv 1331 + 4 \cdot 27 = 1439 \equiv 14 \pmod{19}$.
