---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 31
question_label: "Sample Test Problem 31"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q196.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

31. Find the length of the curve $x = 1 + t^{3/2}$, $y = 2 + t^{3/2}$ from $t = 0$ to $t = 9$.

## Hint

Compute $\sqrt{(dx/dt)^2 + (dy/dt)^2}$.

## Solution

$\dfrac{dx}{dt} = \dfrac{dy}{dt} = \dfrac32 t^{1/2}$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = 2\cdot\frac94 t = \frac92 t,$$

and

$$L = \int_0^9 \sqrt{\frac92 t}\,dt = \frac{3}{\sqrt2}\cdot\frac{2}{3}\left[t^{3/2}\right]_0^9 = \sqrt2\cdot 27 = 27\sqrt2.$$