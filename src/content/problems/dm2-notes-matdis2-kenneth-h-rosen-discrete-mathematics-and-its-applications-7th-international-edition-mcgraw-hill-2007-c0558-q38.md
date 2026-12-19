---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q38"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 38
question_label: "Exercise 38"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q38.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to solve the recurrence relation $a_k = 2a_{k-1} + 3a_{k-2} + 4^k + 6$ with initial conditions $a_0 = 20$ and $a_1 = 60$.

## Hint

Sum over $k \ge 2$, using $\sum_{k \ge 2} 4^k x^k = \dfrac{1}{1 - 4x} - 1 - 4x$ and $\sum_{k \ge 2} 6x^k = \dfrac{6x^2}{1 - x}$.

## Solution

Let $G(x) = \sum_{k \ge 0} a_k x^k$. Summing $a_k - 2a_{k-1} - 3a_{k-2} = 4^k + 6$ over $k \ge 2$:
$$(G - 20 - 60x) - 2x(G - 20) - 3x^2G = \left(\frac{1}{1 - 4x} - 1 - 4x\right) + \frac{6x^2}{1 - x}.$$
The left side is $G(1 - 2x - 3x^2) - 20 - 20x$, and $1 - 2x - 3x^2 = (1 - 3x)(1 + x)$. Hence
$$G(x) = \frac{20 + 20x + \frac{1}{1-4x} - 1 - 4x + \frac{6x^2}{1-x}}{(1 - 3x)(1 + x)} = \frac{-2(20x^3 + x^2 - 40x + 10)}{(1 - x)(1 + x)(1 - 3x)(1 - 4x)}.$$
Partial fractions give
$$G(x) = \frac{16/5}{1 - 4x} + \frac{67/4}{1 - 3x} + \frac{31/20}{1 + x} - \frac{3/2}{1 - x},$$
so
$$a_k = \frac{16}{5}4^k + \frac{67}{4}3^k + \frac{31}{20}(-1)^k - \frac{3}{2}.$$
