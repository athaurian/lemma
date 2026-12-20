---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q067"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 35
question_label: "11.7 Exercise 35"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q067.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-40, find the point of the curve at which the curvature is maximum.

$$y = \ln x$$

## Hint

Express $\kappa$ as a function of $x$ and maximize it, or maximize $\kappa^2$.

## Solution

$y' = \frac{1}{x}$ and $y'' = -\frac{1}{x^2}$, so

$$\kappa = \frac{1/x^2}{(1+1/x^2)^{3/2}} = \frac{x}{(x^2+1)^{3/2}}.$$

Differentiating,

$$\kappa' = \frac{(x^2+1)^{3/2} - x\cdot\tfrac{3}{2}(x^2+1)^{1/2}\cdot 2x}{(x^2+1)^3} = \frac{1-2x^2}{(x^2+1)^{5/2}},$$

which vanishes at $x = \frac{1}{\sqrt{2}}$ (the only critical point for $x>0$) and there changes sign from $+$ to $-$. Hence the curvature is greatest at

$$\left(\frac{1}{\sqrt{2}},\, \ln\frac{1}{\sqrt{2}}\right) = \left(\frac{\sqrt{2}}{2},\, -\frac{\ln 2}{2}\right),$$

where $\kappa = \frac{2\sqrt{3}}{9}$.
