---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q34"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 34
question_label: "Exercise 34"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q34.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 3a_{k-1} + 4^{k-1}$ with the initial condition $a_0 = 1$.

## Hint

The term $4^{k-1}$ contributes $\sum_{k \ge 1} 4^{k-1}x^k = x/(1 - 4x)$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing over $k \ge 1$:
$$G(x) - 1 = 3xG(x) + \frac{x}{1 - 4x}.$$
So
$$G(x)(1 - 3x) = 1 + \frac{x}{1 - 4x} = \frac{1 - 3x}{1 - 4x},\qquad G(x) = \frac{1}{1 - 4x}.$$
Therefore $a_k = 4^k$.
