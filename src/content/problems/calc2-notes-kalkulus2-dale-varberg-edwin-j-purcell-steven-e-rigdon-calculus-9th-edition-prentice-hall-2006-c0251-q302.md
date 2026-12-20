---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 22
question_label: "5.1 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q302.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = x^2 - 9$, $y = (2x-1)(x+3)$.

## Hint

Expand the second curve to $2x^2+5x-3$ and solve $x^2-9 = 2x^2+5x-3$.

## Solution

$(2x-1)(x+3) = 2x^2+5x-3$, and $x^2-9 = 2x^2+5x-3$ gives $x^2+5x+6 = (x+2)(x+3) = 0$, so the intersections are at $x = -3$ and $x = -2$. There $x^2-9 \ge (2x-1)(x+3)$, hence
$$A = \int_{-3}^{-2}\left[(x^2-9)-(2x^2+5x-3)\right]dx = \int_{-3}^{-2}(-x^2-5x-6)\,dx = \left[-\frac{x^3}{3}-\frac{5x^2}{2}-6x\right]_{-3}^{-2} = \boxed{\frac{1}{6}}.$$
Estimate: a thin sliver of width $1$ and height below $1$, so a small area is expected.
