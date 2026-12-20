---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q292"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 12
question_label: "5.1 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q292.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = 5x - x^2$, $y = 0$, between $x = 1$ and $x = 3$.

## Hint

$5x-x^2 = x(5-x)$ is positive between $0$ and $5$, so on $[1,3]$ the area is the plain integral of the curve.

## Solution

$$A = \int_{1}^{3}(5x-x^2)\,dx = \left[\frac{5x^2}{2}-\frac{x^3}{3}\right]_{1}^{3} = \left(\frac{45}{2}-9\right)-\left(\frac52-\frac13\right) = \frac{27}{2}-\frac{13}{6} = \boxed{\frac{34}{3}}.$$
Estimate: the curve ranges from $4$ to $6$ over the interval of length $2$, suggesting roughly $10$ to $12$, and $\frac{34}{3}\approx 11.3$ agrees.
