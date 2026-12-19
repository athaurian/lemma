---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q21"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 21
question_label: "Exercise 21"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q21.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give a combinatorial interpretation of the coefficient of $x^4$ in the expansion $(1 + x + x^2 + x^3 + \cdots)^3$. Use this interpretation to find this number.

## Hint

The coefficient of $x^k$ in $(1 + x + x^2 + \cdots)^n$ counts the ways to distribute $k$ identical objects among $n$ distinct boxes.

## Solution

The coefficient of $x^4$ in $(1 + x + x^2 + \cdots)^3$ is the number of solutions of $e_1 + e_2 + e_3 = 4$ in nonnegative integers: the number of ways to distribute 4 identical objects among 3 distinct boxes, allowing repetition. By the stars-and-bars formula this is
$$\binom{4 + 3 - 1}{3 - 1} = \binom{6}{2} = 15.$$
