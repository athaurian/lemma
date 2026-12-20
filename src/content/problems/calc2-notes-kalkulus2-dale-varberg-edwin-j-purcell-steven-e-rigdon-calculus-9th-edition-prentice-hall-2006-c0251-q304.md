---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "5.1 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$x = (3-y)(y+1)$, $x = 0$.

## Hint

The parabola meets the $y$-axis at $y = -1$ and $y = 3$. Expand and integrate in $y$.

## Solution

$(3-y)(y+1) = -y^2+2y+3 = -(y-3)(y+1)$, positive between $y = -1$ and $y = 3$:
$$A = \int_{-1}^{3}(-y^2+2y+3)\,dy = \left[-\frac{y^3}{3}+y^2+3y\right]_{-1}^{3} = ( -9+9+9 )-\left(\frac13+1-3\right) = 9+\frac{5}{3} = \boxed{\frac{32}{3}}.$$
Estimate: a parabolic segment $4$ wide and $4$ tall, about $\frac23\cdot 4\cdot 4 \approx 10.7$, matching $10.67$.
