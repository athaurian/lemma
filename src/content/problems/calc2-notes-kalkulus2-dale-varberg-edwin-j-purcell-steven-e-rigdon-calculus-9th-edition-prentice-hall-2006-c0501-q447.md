---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q447"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 57
question_label: "10.4 Exercise 57"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q447.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

57. Find the area of the region between the curve $x = e^{2t}$, $y = e^{-t}$, and the $x$-axis from $t = 0$ to $t = \ln 5$. Make a sketch.

## Hint

The area is $\int y\,dx$ over the given interval. Note that $y = e^{-t} > 0$, so the region lies above the $x$-axis.

## Solution

Since $y = e^{-t} > 0$, the area is
$$A = \int y\,dx = \int_0^{\ln 5}e^{-t}\cdot 2e^{2t}\,dt = 2\int_0^{\ln 5}e^{t}\,dt = 2\left[e^t\right]_0^{\ln 5} = 2(5 - 1) = 8.$$
Sketch: eliminating $t$ gives $x = e^{2t}$ and $y = e^{-t}$, so $y = \frac{1}{\sqrt{x}}$. The curve is the decreasing branch from $(1, 1)$ at $t = 0$ to $(25, 1/5)$ at $t = \ln 5$, and the region is the area under it down to the $x$-axis, which is indeed $8$.
