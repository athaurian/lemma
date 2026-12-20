---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q415"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 25
question_label: "10.4 Exercise 25"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q415.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

25. $x = 1 - \cos t$, $y = 1 + \sin t$; $t \ne n\pi$

## Hint

Differentiate with respect to $t$ and simplify to $\cot t$. Then differentiate $\cot t$ and divide by $\frac{dx}{dt}$ once more.

## Solution

Here $\frac{dx}{dt} = \sin t$ and $\frac{dy}{dt} = \cos t$, so
$$\frac{dy}{dx} = \frac{\cos t}{\sin t} = \cot t.$$
Then
$$\frac{d^2y}{dx^2} = \frac{-\csc^2 t}{\sin t} = -\csc^3 t.$$
