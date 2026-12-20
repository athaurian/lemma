---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q309"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "5.1 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q309.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

Sketch the region $R$ bounded by $y = x + 6$, $y = x^3$, and $2y + x = 0$. Then find its area. Hint: Divide $R$ into two pieces.

## Hint

The three curves meet pairwise at $(0,0)$, $(2,8)$ and $(-4,2)$. Split at $x=0$: on $[-4,0]$ the line $y=x+6$ is above $y=-\frac{x}{2}$, on $[0,2]$ it is above $y=x^3$.

## Solution

Pairwise intersections: $x^3 = x+6$ at $x = 2$, $x^3 = -\frac{x}{2}$ at $x = 0$, and $x+6 = -\frac{x}{2}$ at $x = -4$. Splitting $R$ at $x = 0$,
$$A = \int_{-4}^{0}\left[(x+6)-\left(-\frac{x}{2}\right)\right]dx + \int_{0}^{2}\left[(x+6)-x^3\right]dx = \int_{-4}^{0}\left(\frac{3x}{2}+6\right)dx + \int_{0}^{2}(x+6-x^3)\,dx.$$
The first piece is $\left[\frac{3x^2}{4}+6x\right]_{-4}^{0} = 12$ and the second is $\left[\frac{x^2}{2}+6x-\frac{x^4}{4}\right]_{0}^{2} = 10$, so $A = \boxed{22}$.
