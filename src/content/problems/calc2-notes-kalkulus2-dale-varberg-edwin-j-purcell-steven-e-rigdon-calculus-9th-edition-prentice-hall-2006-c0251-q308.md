---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 28
question_label: "5.1 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$x = 4y^4$, $x = 8 - 4y^4$.

## Hint

Solve $4y^4 = 8-4y^4$ for the intersections, then integrate in $y$ between them.

## Solution

$4y^4 = 8-4y^4$ gives $8y^4 = 8$, so $y = \pm 1$, with $8-4y^4 \ge 4y^4$ in between:
$$A = \int_{-1}^{1}\left[(8-4y^4)-4y^4\right]dy = \int_{-1}^{1}(8-8y^4)\,dy = \left[8y-\frac{8y^5}{5}\right]_{-1}^{1} = 2\left(8-\frac85\right) = \boxed{\frac{64}{5}} = 12.8.$$
Estimate: width up to $8$ and height $2$, so something like $12$ is plausible.
