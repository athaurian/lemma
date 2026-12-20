---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q050"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 18
question_label: "11.7 Exercise 18"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q050.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-26, sketch the curve in the $xy$-plane. Then, for the given point, find the curvature and the radius of curvature. Finally, draw the circle of curvature at the point. Hint: For the curvature, you will use the second formula in Theorem A, as in Example 6.

$$y^2 = x-1, \quad (1,0)$$

## Hint

The tangent is vertical at $(1,0)$, so treat $x = y^2+1$ as a function of $y$ and use the curvature formula in that form.

## Solution

At $(1,0)$ the curve $x = y^2+1$ has a vertical tangent, so we use $y$ as the parameter. $x' = 2y$ and $x'' = 2$, so at $y=0$: $x' = 0$, $x'' = 2$ and

$$\kappa = \frac{|x''|}{(1+x'^2)^{3/2}} = 2, \qquad R = \frac{1}{2}.$$

The circle of curvature is centered at $\left(\frac{3}{2}, 0\right)$.
