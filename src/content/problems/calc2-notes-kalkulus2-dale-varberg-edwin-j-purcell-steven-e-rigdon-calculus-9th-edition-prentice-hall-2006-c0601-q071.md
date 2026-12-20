---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q071"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 39
question_label: "11.7 Exercise 39"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q071.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-40, find the point of the curve at which the curvature is maximum.

$$y = e^x$$

## Hint

Set $u = e^x$ and maximize $u/(1+u^2)^{3/2}$.

## Solution

$y' = y'' = e^x$, so $\kappa = \frac{e^x}{(1+e^{2x})^{3/2}}$. With $u = e^x$:

$$\frac{d}{du}\frac{u}{(1+u^2)^{3/2}} = \frac{1-2u^2}{(1+u^2)^{5/2}},$$

so the maximum occurs at $u = \frac{1}{\sqrt{2}}$, that is $x = -\frac{\ln 2}{2}$. The point is

$$\left(-\frac{\ln 2}{2},\, \frac{\sqrt{2}}{2}\right),$$

where $\kappa = \frac{2\sqrt{3}}{9}$.
