---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q003"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 3
question_label: "3"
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

3. Prove that part $(ii)$ of Theorem 1 is true.

## Hint

Theorem 1(ii) states: if $a \mid b$, then $a \mid bc$ for all integers $c$. Unwind the definition of divisibility.

## Solution

Suppose $a \mid b$. By definition there is an integer $s$ with $b = as$. Then for any integer $c$,
$$bc = (as)c = a(sc).$$
Since $sc$ is an integer, this exhibits $bc$ as an integer multiple of $a$, so $a \mid bc$.
