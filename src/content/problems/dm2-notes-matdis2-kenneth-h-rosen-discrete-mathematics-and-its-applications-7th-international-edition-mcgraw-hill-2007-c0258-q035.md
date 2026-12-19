---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q035"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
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

35. Show that if $n \mid m$, where $n$ and $m$ are integers greater than 1, and if $a \equiv b \pmod m$, where $a$ and $b$ are integers, then $a \equiv b \pmod n$.

## Hint

Use transitivity of divisibility: $n \mid m$ and $m \mid (a - b)$.

## Solution

The congruence $a \equiv b \pmod m$ means $m \mid (a - b)$. Since $n \mid m$ and $m \mid (a - b)$, Theorem 1(iii) of Section 4.1 gives $n \mid (a - b)$. Hence $a \equiv b \pmod n$.
