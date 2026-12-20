---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q051"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 19
question_label: "11.7 Exercise 19"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q051.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-26, sketch the curve in the $xy$-plane. Then, for the given point, find the curvature and the radius of curvature. Finally, draw the circle of curvature at the point. Hint: For the curvature, you will use the second formula in Theorem A, as in Example 6.

$$y^2-4x^2 = 20, \quad (2,6)$$

## Hint

Differentiate implicitly: $2yy'-8x = 0$. Then differentiate again to get $y''$.

## Solution

Implicit differentiation gives $2yy'-8x = 0$, so $y' = \frac{4x}{y} = \frac{4}{3}$ at $(2,6)$. Differentiating again,

$$2y'^2 + 2yy'' - 8 = 0 \implies y'' = \frac{4-y'^2}{y} = \frac{4-\frac{16}{9}}{6} = \frac{10}{27}.$$

Thus $1+y'^2 = \frac{25}{9}$ and

$$\kappa = \frac{10/27}{(25/9)^{3/2}} = \frac{2}{25}, \qquad R = \frac{25}{2}.$$

The circle of curvature is centered at $\left(-8, \frac{27}{2}\right)$.
