---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q039"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 38"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q038"
has_diagram: false
has_illegible: false
---

## Problem

39. Use Exercise 38 to show that if $m$ is a positive integer of the form $4k + 3$ for some nonnegative integer $k$, then $m$ is not the sum of the squares of two integers.

## Hint

The squares modulo 4 take only the values 0 and 1, so a sum of two squares is 0, 1, or 2 modulo 4.

## Solution

Suppose $m = a^2 + b^2$. By Exercise 38, $a^2 \equiv 0$ or $1 \pmod 4$ and $b^2 \equiv 0$ or $1 \pmod 4$, hence
$$a^2 + b^2 \equiv 0,\ 1,\ \text{or } 2 \pmod 4.$$
But $m = 4k + 3 \equiv 3 \pmod 4$, which is none of these values. This contradiction shows that $m$ is not the sum of two squares.
