---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q301"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 21
question_label: "5.1 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q301.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = x^2 - 2x$, $y = -x^2$.

## Hint

Set $x^2-2x = -x^2$ to find the intersections, then integrate the upper curve minus the lower one.

## Solution

$x^2-2x = -x^2$ gives $2x^2-2x = 2x(x-1) = 0$, so the curves meet at $x = 0$ and $x = 1$. Between them $-x^2 \ge x^2-2x$, hence
$$A = \int_{0}^{1}\left[-x^2-(x^2-2x)\right]dx = \int_{0}^{1}(2x-2x^2)\,dx = \left[x^2-\frac{2x^3}{3}\right]_{0}^{1} = \boxed{\frac{1}{3}}.$$
Estimate: a lens about $1$ wide and $\frac12$ tall, so roughly $\frac13$ is plausible.
