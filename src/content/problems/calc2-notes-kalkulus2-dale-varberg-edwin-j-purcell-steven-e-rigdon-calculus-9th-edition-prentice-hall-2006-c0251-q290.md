---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 10
question_label: "5.1 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q290.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, use the three-step procedure (slice, approximate, integrate) to set up and evaluate an integral (or integrals) for the area of the indicated region.

The indicated region is bounded above by $y = \sqrt{x}$ and by the line $y = -x + 6$, and below by the $x$-axis.

## Hint

The two upper curves meet at $(4,2)$, so split the area at $x = 4$: the square root governs on $[0,4]$, the line on $[4,6]$.

## Solution

$\sqrt{x} = 6-x$ gives $x = 4$ (the other root, $9$, is extraneous for the square root). The upper boundary is $\sqrt{x}$ on $[0,4]$ and $6-x$ on $[4,6]$:
$$A = \int_{0}^{4}\sqrt{x}\,dx + \int_{4}^{6}(6-x)\,dx = \left[\frac23 x^{3/2}\right]_{0}^{4} + \left[6x-\frac{x^2}{2}\right]_{4}^{6} = \frac{16}{3} + 2 = \boxed{\frac{22}{3}}.$$
