---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q296"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 16
question_label: "5.1 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q296.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = x^3$, $y = 0$, between $x = -3$ and $x = 3$.

## Hint

$x^3$ is odd, so the two signed pieces cancel. Use symmetry: area $= 2\int_0^3 x^3 dx$.

## Solution

On $[-3,0]$ the curve is below the axis and on $[0,3]$ above it, so
$$A = -\int_{-3}^{0}x^3\,dx + \int_{0}^{3}x^3\,dx = 2\int_{0}^{3}x^3\,dx = 2\cdot\frac{81}{4} = \boxed{\frac{81}{2}}.$$
Estimate: the region is roughly a pair of triangles of base $3$ and height $27$, so about $2\cdot\frac{1}{2}\cdot 3\cdot 27\cdot\frac{1}{2}$... more simply, $x^3$ averages about a quarter of its peak on each side, giving roughly $40$.
