---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q289"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 9
question_label: "5.1 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q289.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded by the line $y = x - 1$ and the parabola $x = 3 - y^2$.

## Hint

The curves cross at two points. A horizontal slice of width $\left[(3-y^2)-(y+1)\right]$ is simpler than a vertical one.

## Solution

Writing the line as $x = y+1$ and setting $y+1 = 3-y^2$ gives $y^2+y-2 = (y+2)(y-1) = 0$, so the curves meet at $y = -2$ and $y = 1$, with $3-y^2 \ge y+1$ between them. Using horizontal slices,
$$A = \int_{-2}^{1}\left[(3-y^2)-(y+1)\right]dy = \int_{-2}^{1}(2-y-y^2)\,dy = \left[2y-\frac{y^2}{2}-\frac{y^3}{3}\right]_{-2}^{1} = \frac76+\frac{10}{3} = \boxed{\frac{9}{2}}.$$
