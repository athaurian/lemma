---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q070"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 38
question_label: "11.7 Exercise 38"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q070.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-40, find the point of the curve at which the curvature is maximum.

$$y = \sinh x$$

## Hint

Maximize $\kappa^2 = \frac{u^2-1}{(u^2+1)^3}$ with $u = \cosh x$.

## Solution

$y' = \cosh x$ and $y'' = \sinh x$, so

$$\kappa = \frac{|\sinh x|}{(1+\cosh^2 x)^{3/2}}.$$

Let $u = \cosh x \ge 1$, so $\sinh^2 x = u^2-1$ and $\kappa^2 = \frac{u^2-1}{(u^2+1)^3}$. Differentiating with respect to $u$,

$$\frac{d}{du}\kappa^2 = \frac{2u(u^2+1)^3 - 3(u^2+1)^2\cdot 2u(u^2-1)}{(u^2+1)^6} = \frac{2u(4-2u^2)}{(u^2+1)^4},$$

which vanishes at $u = \sqrt{2}$. Thus $\cosh x = \sqrt{2}$, that is $x = \pm\ln(1+\sqrt{2})$, and the points are

$$\left(\ln(1+\sqrt{2}),\, 1\right) \quad \text{and} \quad \left(-\ln(1+\sqrt{2}),\, -1\right),$$

where $\kappa = \frac{\sqrt{3}}{9}$.
