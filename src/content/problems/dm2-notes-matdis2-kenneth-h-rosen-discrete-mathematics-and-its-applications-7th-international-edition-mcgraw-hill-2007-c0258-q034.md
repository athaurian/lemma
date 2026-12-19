---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q034"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 34
question_label: "34"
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

34. Show that if $a \equiv b \pmod m$ and $c \equiv d \pmod m$, where $a$, $b$, $c$, $d$, and $m$ are integers with $m \ge 2$, then $a - c \equiv b - d \pmod m$.

## Hint

Turn the two congruences into equations $a = b + km$ and $c = d + lm$, then subtract.

## Solution

The hypotheses give $a - b = km$ and $c - d = lm$ for some integers $k, l$. Subtracting the second equation from the first,
$$(a - c) - (b - d) = (a - b) - (c - d) = (k - l)m,$$
hence $m \mid (a - c) - (b - d)$, that is, $a - c \equiv b - d \pmod m$.
