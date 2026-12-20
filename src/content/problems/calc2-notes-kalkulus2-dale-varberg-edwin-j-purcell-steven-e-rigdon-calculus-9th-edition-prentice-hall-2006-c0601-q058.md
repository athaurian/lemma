---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 26
question_label: "11.7 Exercise 26"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q058.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-26, sketch the curve in the $xy$-plane. Then, for the given point, find the curvature and the radius of curvature. Finally, draw the circle of curvature at the point. Hint: For the curvature, you will use the second formula in Theorem A, as in Example 6.

$$y = \tanh x, \quad \left(\ln 2, \frac{3}{5}\right)$$

## Hint

$y' = \operatorname{sech}^2 x = 1-\tanh^2 x$ and $y'' = -2\operatorname{sech}^2 x\tanh x$.

## Solution

At $x = \ln 2$, $\tanh x = \frac{3}{5}$ and $\operatorname{sech}^2 x = 1-\frac{9}{25} = \frac{16}{25}$. Thus $y' = \frac{16}{25}$ and $y'' = -2\cdot\frac{16}{25}\cdot\frac{3}{5} = -\frac{96}{125}$. Since $1+y'^2 = \frac{881}{625}$,

$$\kappa = \frac{96/125}{(881/625)^{3/2}} = \frac{12000}{881\sqrt{881}}, \qquad R = \frac{881\sqrt{881}}{12000}.$$

The circle of curvature is centered at $\left(\ln 2+\frac{881}{750},\, -\frac{593}{480}\right)$.
