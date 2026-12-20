---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 17
question_label: "5.1 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = \sqrt[3]{x}$, $y = 0$, between $x = -2$ and $x = 2$.

## Hint

The cube root is odd, so the two sides have equal area: $2\int_0^2 x^{1/3}dx$.

## Solution

By symmetry about the origin,
$$A = 2\int_{0}^{2}x^{1/3}\,dx = 2\cdot\frac34\cdot 2^{4/3} = \frac32\cdot 2^{4/3} = \boxed{3\sqrt[3]{2}}\approx 3.78.$$
Estimate: the curve reaches about $1.26$ at $x=2$, so each side is roughly a triangle of area $\frac12\cdot 2\cdot 1.26 \approx 1.26$ with a fattened profile, totaling about $3.8$.
