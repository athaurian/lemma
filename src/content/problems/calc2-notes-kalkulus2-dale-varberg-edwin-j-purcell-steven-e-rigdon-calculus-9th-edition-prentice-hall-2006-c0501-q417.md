---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q417"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 27
question_label: "10.4 Exercise 27"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q417.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

27. $x = 3\tan t - 1$, $y = 5\sec t + 2$; $t \ne \frac{(2n + 1)\pi}{2}$

## Hint

Use $\frac{d}{dt}\tan t = \sec^2 t$ and $\frac{d}{dt}\sec t = \sec t\tan t$. The ratio simplifies to a multiple of $\sin t$.

## Solution

Here $\frac{dx}{dt} = 3\sec^2 t$ and $\frac{dy}{dt} = 5\sec t\tan t$, so
$$\frac{dy}{dx} = \frac{5\sec t\tan t}{3\sec^2 t} = \frac{5}{3}\sin t.$$
Then
$$\frac{d^2y}{dx^2} = \frac{\frac{5}{3}\cos t}{3\sec^2 t} = \frac{5\cos^3 t}{9}.$$
