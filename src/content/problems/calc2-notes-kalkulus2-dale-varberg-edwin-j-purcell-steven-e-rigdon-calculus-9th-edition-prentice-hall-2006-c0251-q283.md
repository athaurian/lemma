---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q283"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 3
question_label: "5.1 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q283.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded above by $y = x^2 + 2$ and below by $y = -x$, between $x = -2$ and $x = 2$.

## Hint

The parabola always lies above the line here. Slice vertically: the slice height is $(x^2+2)-(-x)$.

## Solution

On $[-2,2]$ the parabola is above the line, so
$$A = \int_{-2}^{2} \left[(x^2+2)-(-x)\right]dx = \int_{-2}^{2}(x^2+x+2)\,dx = \left[\frac{x^3}{3}+\frac{x^2}{2}+2x\right]_{-2}^{2}.$$
The even part contributes $2\left(\frac83+4\right) = \frac{40}{3}$ and the odd part $\frac{x^2}{2}$ cancels, so $A = \boxed{\frac{40}{3}}$.
