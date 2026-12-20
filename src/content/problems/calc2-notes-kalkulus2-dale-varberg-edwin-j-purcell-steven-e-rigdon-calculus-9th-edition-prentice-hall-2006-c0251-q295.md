---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q295"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 15
question_label: "5.1 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q295.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = \frac{1}{4}(x^2-7)$, $y = 0$, between $x = 0$ and $x = 2$.

## Hint

$x^2-7 < 0$ on $[0,2]$, so the region lies below the axis. Integrate $-\frac14(x^2-7)$.

## Solution

On $[0,2]$, $x^2-7 \le -3 < 0$, so
$$A = \int_{0}^{2}\frac{7-x^2}{4}\,dx = \left[\frac{7x}{4}-\frac{x^3}{12}\right]_{0}^{2} = \frac72-\frac23 = \boxed{\frac{17}{6}}.$$
Estimate: the height runs from $1.75$ to $0.75$ over a width of $2$, so about $\frac12(1.75+0.75)\cdot 2 = 2.5$, and $\frac{17}{6}\approx 2.83$ agrees.
