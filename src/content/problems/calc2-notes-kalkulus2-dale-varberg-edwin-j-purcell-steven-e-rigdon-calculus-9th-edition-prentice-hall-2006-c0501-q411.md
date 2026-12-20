---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q411"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 21
question_label: "10.4 Exercise 21"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q411.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

21. $x = 3t^2$, $y = 4t^3$; $t \ne 0$

## Hint

Use $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$. For the second derivative, differentiate $\frac{dy}{dx}$ with respect to $t$ and divide by $\frac{dx}{dt}$ again.

## Solution

Here $\frac{dx}{dt} = 6t$ and $\frac{dy}{dt} = 12t^2$, so
$$\frac{dy}{dx} = \frac{12t^2}{6t} = 2t.$$
Differentiating with respect to $t$ and dividing by $\frac{dx}{dt}$,
$$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(2t)}{6t} = \frac{2}{6t} = \frac{1}{3t}.$$
