---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q27"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 27
question_label: "Exercise 27"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q27.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions (and a computer algebra package, if available) to find the number of ways to make change for \$1 using

a) dimes and quarters.

b) nickels, dimes, and quarters.

c) pennies, dimes, and quarters.

d) pennies, nickels, dimes, and quarters.

## Hint

The number of ways is the coefficient of $x^{100}$ in the product of factors $1/(1 - x^d)$, one for each available denomination $d$ in cents.

## Solution

The available coins are worth 1, 5, 10 and 25 cents, and we want the coefficient of $x^{100}$.

a) $1/((1 - x^{10})(1 - x^{25}))$: solutions of $10a + 25b = 100$ are $(a, b) = (10, 0), (5, 2), (0, 4)$, so $3$ ways.

b) $1/((1 - x^5)(1 - x^{10})(1 - x^{25}))$: $5a + 10b + 25c = 100$, equivalently $a + 2b + 5c = 20$. Summing over $c = 0, 1, 2, 3, 4$: $11 + 8 + 6 + 3 + 1 = 29$ ways.

c) $1/((1 - x)(1 - x^{10})(1 - x^{25}))$: $a + 10b + 25c = 100$. Summing over $c = 0, \ldots, 4$: $11 + 8 + 6 + 3 + 1 = 29$ ways.

d) $1/((1 - x)(1 - x^5)(1 - x^{10})(1 - x^{25}))$: the coefficient of $x^{100}$ is $242$ ways.
