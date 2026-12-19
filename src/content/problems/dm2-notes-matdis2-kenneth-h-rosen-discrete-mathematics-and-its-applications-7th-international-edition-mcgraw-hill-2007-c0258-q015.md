---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q015"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 15
question_label: "15"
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

15. Let $m$ be a positive integer. Show that $a \equiv b \pmod m$ if $a \bmod m = b \bmod m$.

## Hint

Write both numbers in the form $qm + r$ with the same remainder $r$ and subtract.

## Solution

Write $a = q_1 m + r$ and $b = q_2 m + r$ using the division algorithm, where the remainders agree by hypothesis and $0 \le r < m$. Then
$$a - b = (q_1 - q_2)m,$$
which is a multiple of $m$. Hence $a \equiv b \pmod m$.
