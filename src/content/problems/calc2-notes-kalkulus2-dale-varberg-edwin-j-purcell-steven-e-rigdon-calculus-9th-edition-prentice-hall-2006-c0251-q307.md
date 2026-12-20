---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "5.1 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q307.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$4y^2 - 2x = 0$, $4y^2 + 4x - 12 = 0$.

## Hint

Solve each for $x$: $x = 2y^2$ and $x = 3-y^2$. They meet where $2y^2 = 3-y^2$.

## Solution

$x = 2y^2$ and $x = 3-y^2$ meet at $3y^2 = 3$, so $y = \pm 1$, with the parabola $x = 3-y^2$ to the right in between:
$$A = \int_{-1}^{1}\left[(3-y^2)-2y^2\right]dy = \int_{-1}^{1}(3-3y^2)\,dy = \left[3y-y^3\right]_{-1}^{1} = \boxed{4}.$$
Estimate: width up to $3$ and height $2$, so about $4$ is plausible.
