---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q416"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 26
question_label: "10.4 Exercise 26"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q416.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

26. $x = 3 - 2\cos t$, $y = -1 + 5\sin t$; $t \ne n\pi$

## Hint

Differentiate both coordinates and divide to get $\frac{dy}{dx}$. Differentiate that result and divide by $\frac{dx}{dt}$.

## Solution

Here $\frac{dx}{dt} = 2\sin t$ and $\frac{dy}{dt} = 5\cos t$, so
$$\frac{dy}{dx} = \frac{5\cos t}{2\sin t} = \frac{5}{2}\cot t.$$
Then
$$\frac{d^2y}{dx^2} = \frac{-\frac{5}{2}\csc^2 t}{2\sin t} = -\frac{5}{4}\csc^3 t.$$
