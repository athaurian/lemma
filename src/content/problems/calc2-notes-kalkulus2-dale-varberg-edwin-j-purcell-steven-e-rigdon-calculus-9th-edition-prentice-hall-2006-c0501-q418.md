---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q418"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 28
question_label: "10.4 Exercise 28"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q418.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

28. $x = \cot t - 2$, $y = -2\csc t + 5$; $0 < t < \pi$

## Hint

Use $\frac{d}{dt}\cot t = -\csc^2 t$ and $\frac{d}{dt}\csc t = -\csc t\cot t$. Simplify the ratio before differentiating again.

## Solution

Here $\frac{dx}{dt} = -\csc^2 t$ and $\frac{dy}{dt} = 2\csc t\cot t$, so
$$\frac{dy}{dx} = \frac{2\csc t\cot t}{-\csc^2 t} = -2\frac{\cot t}{\csc t} = -2\cos t.$$
Then
$$\frac{d^2y}{dx^2} = \frac{2\sin t}{-\csc^2 t} = -2\sin^3 t.$$
