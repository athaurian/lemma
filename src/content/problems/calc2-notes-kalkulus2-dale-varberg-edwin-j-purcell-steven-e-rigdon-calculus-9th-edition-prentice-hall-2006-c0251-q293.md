---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 13
question_label: "5.1 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q293.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = (x-4)(x+2)$, $y = 0$, between $x = 0$ and $x = 3$.

## Hint

The parabola is below the $x$-axis on $[0,3]$, so integrate the negative of $(x-4)(x+2)$ or take the absolute value.

## Solution

$(x-4)(x+2) = x^2-2x-8$ has zeros at $x = -2$ and $x = 4$, so it is negative on $[0,3]$:
$$A = -\int_{0}^{3}(x^2-2x-8)\,dx = -\left[\frac{x^3}{3}-x^2-8x\right]_{0}^{3} = -(9-9-24) = \boxed{24}.$$
Estimate: the height grows from $8$ to about $8$ (minimum $9$ at $x=1$), over a width of $3$, so roughly $24$.
