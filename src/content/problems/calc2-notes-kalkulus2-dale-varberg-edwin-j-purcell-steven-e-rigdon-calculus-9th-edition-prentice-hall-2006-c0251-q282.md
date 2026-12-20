---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q282"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 2
question_label: "5.1 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q282.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded above by $y = x^3 - x + 2$, below by the $x$-axis, and between $x = -1$ and $x = 2$.

## Hint

Slice vertically with height $x^3-x+2$. Check that the curve stays above the $x$-axis on $[-1,2]$ before integrating directly.

## Solution

On $[-1,2]$ the cubic stays above the $x$-axis (its local minimum is $2-\frac{2}{3\sqrt3}>0$), so
$$A = \int_{-1}^{2} (x^3-x+2)\,dx = \left[\frac{x^4}{4}-\frac{x^2}{2}+2x\right]_{-1}^{2} = (4-2+4)-\left(\frac14-\frac12-2\right) = 6+\frac94 = \boxed{\frac{33}{4}}.$$
