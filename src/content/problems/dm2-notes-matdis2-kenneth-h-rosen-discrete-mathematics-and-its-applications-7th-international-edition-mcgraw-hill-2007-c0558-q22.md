---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 22
question_label: "Exercise 22"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q22.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give a combinatorial interpretation of the coefficient of $x^6$ in the expansion $(1 + x + x^2 + x^3 + \cdots)^n$. Use this interpretation to find this number.

## Hint

As in the previous exercise: count nonnegative integer solutions of $e_1 + \cdots + e_n = 6$.

## Solution

The coefficient of $x^6$ is the number of solutions of $e_1 + e_2 + \cdots + e_n = 6$ in nonnegative integers, that is, the number of ways to choose 6 objects from $n$ types with repetition allowed. By stars and bars,
$$\binom{6 + n - 1}{n - 1} = \binom{n + 5}{6} = \binom{n + 5}{n - 1}.$$
