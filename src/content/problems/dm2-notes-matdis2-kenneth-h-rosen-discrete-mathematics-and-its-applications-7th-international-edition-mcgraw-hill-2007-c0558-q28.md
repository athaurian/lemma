---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 28
question_label: "Exercise 28"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q28.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions (and a computer algebra package, if available) to find the number of ways to make change for \$1 using pennies, nickels, dimes, and quarters with

a) no more than 10 pennies.

b) no more than 10 pennies and no more than 10 nickels.

c) no more than 10 coins.

## Hint

Restrict each factor to the allowed range: for example, at most 10 pennies gives $(1 - x^{11})/(1 - x)$. For (c) introduce a second variable $y$ marking the number of coins and take the coefficient of $x^{100}y^{10}$ in $1/((1 - xy)(1 - x^5y)(1 - x^{10}y)(1 - x^{25}y))$.

## Solution

a) The generating function is $\dfrac{1 - x^{11}}{(1 - x)(1 - x^5)(1 - x^{10})(1 - x^{25})}$. The coefficient of $x^{100}$ is $79$.

b) The generating function is $\dfrac{(1 - x^{11})^2}{(1 - x)(1 - x^5)(1 - x^{10})(1 - x^{25})}$. The coefficient of $x^{100}$ is $37$.

c) Mark the number of coins with $y$: we need $[x^{100}y^{\le 10}]\dfrac{1}{(1 - xy)(1 - x^5y)(1 - x^{10}y)(1 - x^{25}y)}$. Counting directly, $12$ combinations use at most 10 coins.
