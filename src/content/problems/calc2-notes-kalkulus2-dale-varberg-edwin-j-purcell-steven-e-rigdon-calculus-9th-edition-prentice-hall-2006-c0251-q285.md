---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q285"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 5
question_label: "5.1 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q285.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded by $y = 2 - x^2$ and $y = x$.

## Hint

Find where the curve and the line meet, then integrate the parabola minus the line between those points.

## Solution

Set $2-x^2 = x$: $x^2+x-2 = (x+2)(x-1) = 0$, so the graphs meet at $x = -2$ and $x = 1$, with the parabola above the line in between. Then
$$A = \int_{-2}^{1}(2-x^2-x)\,dx = \left[2x-\frac{x^3}{3}-\frac{x^2}{2}\right]_{-2}^{1} = \frac76-\left(-\frac{10}{3}\right) = \boxed{\frac{9}{2}}.$$
