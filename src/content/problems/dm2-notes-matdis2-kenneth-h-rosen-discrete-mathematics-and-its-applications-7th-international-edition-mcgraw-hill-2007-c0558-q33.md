---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q33"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 33
question_label: "Exercise 33"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q33.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 3a_{k-1} + 2$ with the initial condition $a_0 = 1$.

## Hint

The nonhomogeneous term $2$ contributes $2x/(1-x)$ after summing over $k \ge 1$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k = 3a_{k-1} + 2$ over $k \ge 1$:
$$G(x) - 1 = 3xG(x) + \frac{2x}{1 - x}.$$
Hence
$$G(x)(1 - 3x) = 1 + \frac{2x}{1 - x} = \frac{1 + x}{1 - x},\qquad G(x) = \frac{1 + x}{(1 - x)(1 - 3x)}.$$
Partial fractions give $G(x) = \dfrac{-1}{1 - x} + \dfrac{2}{1 - 3x}$, so
$$a_k = 2\cdot 3^k - 1.$$
