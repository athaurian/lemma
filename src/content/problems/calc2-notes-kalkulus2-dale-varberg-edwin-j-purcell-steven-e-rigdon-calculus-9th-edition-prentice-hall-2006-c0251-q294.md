---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 14
question_label: "5.1 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = x^2 - 4x - 5$, $y = 0$, between $x = -1$ and $x = 4$.

## Hint

$x^2-4x-5 = (x-5)(x+1)$ is negative between its roots, and $[-1,4]$ lies inside them.

## Solution

The zeros are $x = -1$ and $x = 5$, so the curve is below the axis on $[-1,4]$:
$$A = -\int_{-1}^{4}(x^2-4x-5)\,dx = -\left[\frac{x^3}{3}-2x^2-5x\right]_{-1}^{4} = -\left[\left(\frac{64}{3}-32-20\right)-\left(-\frac13-2+5\right)\right] = -\left[-\frac{92}{3}-\frac{8}{3}\right] = \boxed{\frac{100}{3}}.$$
Estimate: depth up to $9$ over a width of $5$ with a parabolic profile suggests about $\frac23 \cdot 5 \cdot 9 \approx 30$ as a lower guide, and the exact value $33.3$ is consistent.
