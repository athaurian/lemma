---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q420"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 30
question_label: "10.4 Exercise 30"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q420.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

30. $x = \frac{2}{1 + t^2}$, $y = \frac{2}{t(1 + t^2)}$; $t \ne 0$

## Hint

Write $y = \frac{2}{t + t^3}$ and differentiate with the quotient rule. The ratio $\frac{dy}{dx}$ simplifies a lot before you differentiate again.

## Solution

First,
$$\frac{dx}{dt} = -\frac{4t}{(1 + t^2)^2}, \qquad \frac{dy}{dt} = -\frac{2(1 + 3t^2)}{t^2(1 + t^2)^2}.$$
Dividing,
$$\frac{dy}{dx} = \frac{-2(1 + 3t^2)}{t^2(1 + t^2)^2}\cdot\left(-\frac{(1 + t^2)^2}{4t}\right) = \frac{1 + 3t^2}{2t^3}.$$
Differentiating with respect to $t$,
$$\frac{d}{dt}\left(\frac{1 + 3t^2}{2t^3}\right) = -\frac{3(1 + t^2)}{2t^4}.$$
Dividing by $\frac{dx}{dt}$,
$$\frac{d^2y}{dx^2} = -\frac{3(1 + t^2)}{2t^4}\cdot\left(-\frac{(1 + t^2)^2}{4t}\right) = \frac{3(1 + t^2)^3}{8t^5}.$$
