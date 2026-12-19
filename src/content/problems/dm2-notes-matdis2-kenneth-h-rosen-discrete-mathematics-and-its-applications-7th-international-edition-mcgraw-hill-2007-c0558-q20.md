---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 20
question_label: "Exercise 20"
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

What is the generating function for the sequence $\{c_k\}$, where $c_k$ represents the number of ways to make change for $k$ pesos using bills worth 10 pesos, 20 pesos, 50 pesos, and 100 pesos?

## Hint

Same reasoning as the previous exercise: one factor $1/(1 - x^d)$ per denomination $d$.

## Solution

$$G(x) = \frac{1}{(1 - x^{10})(1 - x^{20})(1 - x^{50})(1 - x^{100})}.$$
The coefficient of $x^k$ counts the quadruples $(a, b, c, d)$ of nonnegative integers with $10a + 20b + 50c + 100d = k$.
