---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 7
question_label: "5.1 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q287.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded by $y = x^3 - x^2 - 6x$ and the $x$-axis, one shaded part lying above the axis and one below it.

## Hint

Factor the cubic to get its three zeros, then integrate the absolute value piece by piece.

## Solution

$x^3-x^2-6x = x(x-3)(x+2)$, so the zeros are $x = -2, 0, 3$. The curve is positive on $(-2,0)$ and negative on $(0,3)$. With $F(x) = \frac{x^4}{4}-\frac{x^3}{3}-3x^2$,
$$A = \int_{-2}^{0}f\,dx - \int_{0}^{3}f\,dx = \left(F(0)-F(-2)\right)-\left(F(3)-F(0)\right) = \frac{16}{3}+\frac{63}{4} = \boxed{\frac{253}{12}}.$$
