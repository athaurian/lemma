---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "5.1 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q303.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$x = 8y - y^2$, $x = 0$.

## Hint

Treat $x$ as a function of $y$: the parabola opens to the left of the line $x=0$ between $y=0$ and $y=8$, so slice horizontally.

## Solution

$8y-y^2 = y(8-y) = 0$ at $y = 0$ and $y = 8$, and $8y-y^2 \ge 0$ between them. With horizontal slices,
$$A = \int_{0}^{8}(8y-y^2)\,dy = \left[4y^2-\frac{y^3}{3}\right]_{0}^{8} = 256-\frac{512}{3} = \boxed{\frac{256}{3}}.$$
Estimate: the parabola spans $8$ vertically and reaches $x=16$ at its vertex, so roughly $\frac23\cdot 8\cdot 16 \approx 85$, matching $\frac{256}{3}\approx 85.3$.
