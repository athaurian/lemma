---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 9
question_label: "4.2 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-10, use the given values of $a$ and $b$ and express the given limit as a definite integral.

$$\lim_{|P|\to 0}\sum_{i=1}^{n}\frac{\bar{x}_i^2}{1 + \bar{x}_i}\,\Delta x_i; \quad a = -1, \ b = 1$$

## Hint

Match $\sum f(\bar x_i)\Delta x_i$ with $\int_a^b f(x)\,dx$.

## Solution

With $f(x) = \frac{x^2}{1+x}$ on $[-1,1]$:
$$\lim_{|P|\to 0}\sum_{i=1}^{n}\frac{\bar{x}_i^2}{1 + \bar{x}_i}\Delta x_i = \boxed{\int_{-1}^{1}\frac{x^2}{1+x}\,dx}.$$

Note: the integrand is unbounded at $x = -1$, so the sum actually diverges; the exercise asks for the formal definite integral.
