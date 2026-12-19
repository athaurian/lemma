---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q085"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. How is the one's complement representation of the difference of two integers obtained from the one's complement representations of these integers?

## Hint

Use $a - b = a + (-b)$ and the answer of Exercise 36.

## Solution

Complement every bit of the one's complement representation of $b$ to obtain $-b$ (Exercise 36), then add the representations of $a$ and $-b$ with end-around carry (Exercise 37). The result is the one's complement representation of $a - b$.
