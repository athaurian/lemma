---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q367"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 46
question_label: "10.3 Exercise 46"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q367.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$4xy - 3y^2 = 64$$

## Hint

Use $\cot 2\theta = \frac{A-C}{B}$ with $A = 0$ and then a right triangle with legs $3$ and $4$.

## Solution

Here $A = 0$, $B = 4$ and $C = -3$, so

$$\cot 2\theta = \frac{0-(-3)}{4} = \frac{3}{4}.$$

Hence $\cos 2\theta = \frac{3}{5}$, and

$$\cos\theta = \sqrt{\frac{1+\cos 2\theta}{2}} = \frac{2}{\sqrt{5}}, \qquad \sin\theta = \sqrt{\frac{1-\cos 2\theta}{2}} = \frac{1}{\sqrt{5}}.$$

The rotation formulas are

$$x = \frac{2u-v}{\sqrt{5}}, \qquad y = \frac{u+2v}{\sqrt{5}}.$$

Substituting,

$$4xy - 3y^2 = \frac{4(2u-v)(u+2v) - 3(u+2v)^2}{5} = \frac{5u^2 - 20v^2}{5} = u^2 - 4v^2.$$

The equation becomes

$$u^2 - 4v^2 = 64, \qquad \frac{u^2}{64} - \frac{v^2}{16} = 1.$$

The graph is a hyperbola centered at the origin. The rotated axes are tilted by $\theta$ with $\tan\theta = \frac{1}{2}$, and the hyperbola opens along the $u$-axis.
