---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 26
question_label: "5.1 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$x = y^2 - 2y$, $x - y - 4 = 0$.

## Hint

Write the line as $x = y+4$ and solve $y^2-2y = y+4$.

## Solution

$y^2-2y = y+4$ gives $y^2-3y-4 = (y-4)(y+1) = 0$, so $y = -1$ and $y = 4$, with the line to the right of the parabola in between:
$$A = \int_{-1}^{4}\left[(y+4)-(y^2-2y)\right]dy = \int_{-1}^{4}(-y^2+3y+4)\,dy = \left[-\frac{y^3}{3}+\frac{3y^2}{2}+4y\right]_{-1}^{4} = \frac{56}{3}+\frac{13}{6} = \boxed{\frac{125}{6}}\approx 20.8.$$
Estimate: a parabolic segment $5$ tall and about $6$ wide, $\frac23\cdot 5\cdot 6.25 \approx 21$, agrees.
