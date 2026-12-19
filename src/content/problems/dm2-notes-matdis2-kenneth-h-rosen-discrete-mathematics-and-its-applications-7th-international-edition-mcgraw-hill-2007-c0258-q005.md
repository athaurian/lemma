---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q005"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 5
question_label: "5"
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

5. Show that if $a \mid b$ and $b \mid a$, where $a$ and $b$ are integers, then $a = b$ or $a = -b$.

## Hint

Write $b = as$ and $a = bt$, then substitute. Treat $a = 0$ separately before dividing.

## Solution

Suppose $a \mid b$ and $b \mid a$, so $b = as$ and $a = bt$ for integers $s, t$. Substituting gives $a = (as)t = a(st)$.

If $a = 0$, then $b = 0 \cdot s = 0$, so $a = b = 0$.

If $a \neq 0$, we may divide by $a$ to get $st = 1$. The only integer factorizations of 1 are $1 \cdot 1$ and $(-1)(-1)$, so $s = \pm 1$. Hence $b = as = \pm a$, that is, $a = b$ or $a = -b$.
