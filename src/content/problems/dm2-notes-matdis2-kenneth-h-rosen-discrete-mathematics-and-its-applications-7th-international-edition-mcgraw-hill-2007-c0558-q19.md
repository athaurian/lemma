---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 19
question_label: "Exercise 19"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What is the generating function for the sequence $\{c_k\}$, where $c_k$ is the number of ways to make change for $k$ dollars using \$1 bills, \$2 bills, \$5 bills, and \$10 bills?

## Hint

For each denomination, any number of bills may be used, so each contributes a factor $1 + x^d + x^{2d} + \cdots = 1/(1 - x^d)$.

## Solution

A choice of $a$ one-dollar bills, $b$ two-dollar bills, $c$ five-dollar bills, and $d$ ten-dollar bills contributes $x^{a + 2b + 5c + 10d}$. Summing over all choices,
$$G(x) = \left(\sum_{a \ge 0} x^a\right)\left(\sum_{b \ge 0} x^{2b}\right)\left(\sum_{c \ge 0} x^{5c}\right)\left(\sum_{d \ge 0} x^{10d}\right) = \frac{1}{(1 - x)(1 - x^2)(1 - x^5)(1 - x^{10})}.$$
