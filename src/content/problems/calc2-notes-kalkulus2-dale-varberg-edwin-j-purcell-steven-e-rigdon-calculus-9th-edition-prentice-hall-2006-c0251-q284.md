---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q284"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 4
question_label: "5.1 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q284.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded by $y = x^2 + 2x - 3$ and the $x$-axis, lying below the axis between the two intercepts.

## Hint

Factor $x^2+2x-3$ to find the intercepts, then integrate the negative of the curve between them.

## Solution

$x^2+2x-3 = (x+3)(x-1)$, so the curve meets the $x$-axis at $x = -3$ and $x = 1$ and is negative in between. Hence
$$A = -\int_{-3}^{1}(x^2+2x-3)\,dx = -\left[\frac{x^3}{3}+x^2-3x\right]_{-3}^{1} = -\left[\left(\frac13+1-3\right)-(-9+9+9)\right] = -\left[-\frac53-9\right] = \boxed{\frac{32}{3}}.$$
