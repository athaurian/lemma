---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q373"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 16
question_label: "4.3 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q373.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $\int_0^1 f(x)\,dx = 2$, $\int_1^2 f(x)\,dx = 3$, $\int_0^1 g(x)\,dx = -1$, and $\int_1^2 g(x)\,dx = 4$. Use properties of definite integrals (linearity, interval additivity, and so on) to calculate each of the integrals in Problems 9-16.

$$\int_0^2 \left[\sqrt{3}\,f(t) + \sqrt{2}\,g(t) + \pi\right] dt$$

## Hint

Use linearity and interval additivity, with $\int_0^2 = \int_0^1 + \int_1^2$.

## Solution

By linearity and additivity,
$$\int_0^2\left[\sqrt3 f + \sqrt2 g + \pi\right]dt = \sqrt3\int_0^2 f + \sqrt2\int_0^2 g + \pi\int_0^2 dt = \sqrt3(5) + \sqrt2(3) + 2\pi.$$
Hence
$$\boxed{5\sqrt3 + 3\sqrt2 + 2\pi \approx 19.03}.$$
