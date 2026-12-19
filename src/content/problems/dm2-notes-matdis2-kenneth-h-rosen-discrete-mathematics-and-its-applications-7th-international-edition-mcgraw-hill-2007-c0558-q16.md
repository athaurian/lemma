---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 16
question_label: "Exercise 16"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to find the number of ways to choose a dozen bagels from three varieties --- egg, salty, and plain --- if at least two bagels of each kind but no more than three salty bagels are chosen.

## Hint

Egg and plain each contribute $x^2 + x^3 + \cdots$, salty contributes $x^2 + x^3$, and we want the coefficient of $x^{12}$.

## Solution

The generating function is
$$(x^2 + x^3 + x^4 + \cdots)^2(x^2 + x^3) = \frac{x^4}{(1 - x)^2}\cdot x^2(1 + x) = \frac{x^6(1 + x)}{(1 - x)^2}.$$
The coefficient of $x^{12}$ is the coefficient of $x^6$ in $(1 + x)/(1 - x)^2$. Since $\dfrac{1}{(1-x)^2} = \sum_k (k+1)x^k$:
$$[x^6] = 7 + 6 = 13.$$
Equivalently, with two bagels of each kind fixed, distribute the remaining 6 among egg, plain (unlimited) and salty (at most 1): $7$ ways with no extra salty bagel, $6$ with one, total $13$.
