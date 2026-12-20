---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q305"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 25
question_label: "5.1 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q305.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$x = -6y^2 + 4y$, $x + 3y - 2 = 0$.

## Hint

Write the line as $x = 2-3y$ and solve $-6y^2+4y = 2-3y$. The curves meet at two nearby values of $y$, so the region is thin.

## Solution

$2-3y = -6y^2+4y$ gives $6y^2-7y+2 = (2y-1)(3y-2) = 0$, so $y = \frac12$ and $y = \frac23$, with the parabola to the right of the line between them. Hence
$$A = \int_{1/2}^{2/3}\left[(-6y^2+4y)-(2-3y)\right]dy = \int_{1/2}^{2/3}(-6y^2+7y-2)\,dy = \left[-2y^3+\frac{7y^2}{2}-2y\right]_{1/2}^{2/3} = -\frac{10}{27}+\frac{3}{8} = \boxed{\frac{1}{216}}\approx 0.0046.$$
Estimate: the region is about $\frac16$ wide and $\frac{1}{36}$ tall at most, so a value near $0.005$ is expected.
