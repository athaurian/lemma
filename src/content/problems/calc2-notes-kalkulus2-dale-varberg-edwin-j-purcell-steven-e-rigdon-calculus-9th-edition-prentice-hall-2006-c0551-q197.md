---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-review-sample"
question_number: 32
question_label: "Sample Test Problem 32"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q197.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 562)"
rubric_files: []
has_diagram: false
---

## Problem

32. Find the length of the curve $x = \cos t + t\sin t$, $y = \sin t - t\cos t$ from $0$ to $2\pi$. Make a sketch.

## Hint

Differentiate and simplify, the terms with $\cos t\sin t$ cancel.

## Solution

$$\frac{dx}{dt} = -\sin t + \sin t + t\cos t = t\cos t, \qquad \frac{dy}{dt} = \cos t - \cos t + t\sin t = t\sin t.$$

Hence $\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2 = t^2(\cos^2 t + \sin^2 t) = t^2$, and

$$L = \int_0^{2\pi} |t|\,dt = \int_0^{2\pi} t\,dt = 2\pi^2.$$

The sketch is the involute of the circle: starting at $(1, 0)$ on the unit circle, it spirals outward counterclockwise, with the point at $t$ lying on the tangent to the circle at angle $t$.