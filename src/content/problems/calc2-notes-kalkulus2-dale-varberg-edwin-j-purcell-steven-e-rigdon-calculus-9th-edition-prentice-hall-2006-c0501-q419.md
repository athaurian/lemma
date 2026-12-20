---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q419"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 29
question_label: "10.4 Exercise 29"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q419.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

29. $x = \frac{1}{1 + t^2}$, $y = \frac{1}{t(1 - t)}$; $0 < t < 1$

## Hint

Differentiate each coordinate with the quotient rule. The first derivative factors, and the second derivative follows from differentiating that factorized form and dividing by $dx/dt$.

## Solution

First,
$$\frac{dx}{dt} = -\frac{2t}{(1 + t^2)^2}, \qquad \frac{dy}{dt} = \frac{2t - 1}{t^2(1 - t)^2}.$$
Dividing,
$$\frac{dy}{dx} = \frac{2t - 1}{t^2(1 - t)^2}\cdot\left(-\frac{(1 + t^2)^2}{2t}\right) = -\frac{(2t - 1)(1 + t^2)^2}{2t^3(1 - t)^2}.$$
Differentiating this with respect to $t$ (quotient and product rules) gives
$$\frac{d}{dt}\left(\frac{dy}{dx}\right) = -\frac{(1 + t^2)(3t^3 + 7t^2 - 9t + 3)}{2t^4(1 - t)^3}.$$
Dividing by $\frac{dx}{dt}$,
$$\frac{d^2y}{dx^2} = \frac{(1 + t^2)^3(3t^3 + 7t^2 - 9t + 3)}{4t^5(1 - t)^3}.$$
