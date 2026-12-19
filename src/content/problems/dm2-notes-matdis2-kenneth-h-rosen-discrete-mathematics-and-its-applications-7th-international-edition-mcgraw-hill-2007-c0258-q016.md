---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q016"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. Let $m$ be a positive integer. Show that $a \bmod m = b \bmod m$ if $a \equiv b \pmod m$.

## Hint

Let $r_1$ and $r_2$ be the remainders and show that $m$ divides $r_1 - r_2$, where $|r_1 - r_2| < m$.

## Solution

Write $a = q_1 m + r_1$ and $b = q_2 m + r_2$ with $0 \le r_1, r_2 < m$. If $a \equiv b \pmod m$, then $m \mid (a - b) = (q_1 - q_2)m + (r_1 - r_2)$, hence $m \mid (r_1 - r_2)$.

But $-m < r_1 - r_2 < m$, and the only multiple of $m$ in that interval is 0. Therefore $r_1 = r_2$, that is, $a \bmod m = b \bmod m$.
