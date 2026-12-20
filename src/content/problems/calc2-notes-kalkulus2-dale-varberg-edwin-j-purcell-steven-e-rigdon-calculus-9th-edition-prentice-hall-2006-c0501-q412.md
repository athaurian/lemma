---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q412"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 22
question_label: "10.4 Exercise 22"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q412.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-30, find $dy/dx$ and $d^2y/dx^2$ without eliminating the parameter.

22. $x = 6s^2$, $y = -2s^3$; $s \ne 0$

## Hint

Differentiate both coordinates with respect to $s$ and divide. Apply the same quotient to $\frac{dy}{dx}$ for the second derivative.

## Solution

Here $\frac{dx}{ds} = 12s$ and $\frac{dy}{ds} = -6s^2$, so
$$\frac{dy}{dx} = \frac{-6s^2}{12s} = -\frac{s}{2}.$$
Then
$$\frac{d^2y}{dx^2} = \frac{\frac{d}{ds}\left(-\frac{s}{2}\right)}{12s} = \frac{-\frac{1}{2}}{12s} = -\frac{1}{24s}.$$
