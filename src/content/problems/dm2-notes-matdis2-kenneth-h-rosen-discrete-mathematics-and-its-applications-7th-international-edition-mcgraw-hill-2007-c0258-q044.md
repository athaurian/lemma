---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q044"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 44
question_label: "44"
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

44. Show that the distributive property of multiplication over addition holds for $Z_m$, where $m \ge 2$ is an integer.

## Hint

Reduce $a(b + c)$ and $ab + ac$ modulo $m$ and use the integer distributive law.

## Solution

In the integers $a(b + c) = ab + ac$. Taking both sides modulo $m$ preserves the congruence, hence
$$a \cdot_m (b +_m c) = (a(b + c)) \bmod m = (ab + ac) \bmod m = (a \cdot_m b) +_m (a \cdot_m c).$$
