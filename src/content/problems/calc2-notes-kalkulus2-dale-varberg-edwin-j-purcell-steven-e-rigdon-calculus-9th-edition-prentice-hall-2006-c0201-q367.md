---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q367"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 10
question_label: "4.3 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q367.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $\int_0^1 f(x)\,dx = 2$, $\int_1^2 f(x)\,dx = 3$, $\int_0^1 g(x)\,dx = -1$, and $\int_1^2 g(x)\,dx = 4$. Use properties of definite integrals (linearity, interval additivity, and so on) to calculate each of the integrals in Problems 9-16.

$$\int_0^2 2f(x)\,dx$$

## Hint

Use linearity and interval additivity, with $\int_0^2 = \int_0^1 + \int_1^2$ when needed.

## Solution

By linearity and additivity:
$$\int_0^2 2f(x)\,dx = 2\left(\int_0^1 f + \int_1^2 f\right) = 2(2+3) = 10.$$
