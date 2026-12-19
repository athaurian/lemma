---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q32"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 32
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q32.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 7a_{k-1}$ with the initial condition $a_0 = 5$.

## Hint

Multiply the recurrence by $x^k$, sum over $k \ge 1$, and express everything in terms of $G(x) = \sum a_k x^k$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k = 7a_{k-1}$ over $k \ge 1$ gives $G(x) - a_0 = 7xG(x)$, so
$$G(x) = \frac{5}{1 - 7x}.$$
Expanding, $G(x) = 5\sum_{k \ge 0} 7^k x^k$, hence $a_k = 5\cdot 7^k$.
