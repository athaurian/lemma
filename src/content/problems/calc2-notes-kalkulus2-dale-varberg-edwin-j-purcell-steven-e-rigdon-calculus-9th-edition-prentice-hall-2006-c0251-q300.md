---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q300"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 20
question_label: "5.1 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q300.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = \sqrt{x}$, $y = x - 4$, $x = 0$.

## Hint

The curve and line meet where $\sqrt{x} = x-4$. On $[0,a]$ the curve is above the line, so integrate $\sqrt{x}-x+4$.

## Solution

From $\sqrt{x} = x-4$ we get $x = (x-4)^2$, so $x^2-9x+16 = 0$ and $x = \frac{9+\sqrt{17}}{2}$ (the other root gives a negative square root). On $[0,a]$ with $a = \frac{9+\sqrt{17}}{2}$,
$$A = \int_{0}^{a}(\sqrt{x}-x+4)\,dx = \frac23 a^{3/2}-\frac{a^2}{2}+4a.$$
Using $a = \frac{9+\sqrt{17}}{2}$ and $\sqrt{a} = \frac{\sqrt{17}+1}{2}$,
$$A = \frac{121+17\sqrt{17}}{12}\approx \boxed{15.92}.$$
