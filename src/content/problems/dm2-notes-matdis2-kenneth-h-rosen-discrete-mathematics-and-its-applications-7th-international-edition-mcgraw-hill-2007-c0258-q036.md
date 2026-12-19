---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q036"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 36
question_label: "36"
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

36. Show that if $a$, $b$, $c$, and $m$ are integers such that $m \ge 2$, $c > 0$, and $a \equiv b \pmod m$, then $ac \equiv bc \pmod{mc}$.

## Hint

From $a - b = km$, multiply by $c$ to exhibit $ac - bc$ as a multiple of $mc$.

## Solution

Since $a \equiv b \pmod m$, we have $a - b = km$ for some integer $k$. Multiplying by $c$,
$$ac - bc = c(a - b) = (kc)m = k(mc),$$
so $mc \mid (ac - bc)$, that is, $ac \equiv bc \pmod{mc}$.
