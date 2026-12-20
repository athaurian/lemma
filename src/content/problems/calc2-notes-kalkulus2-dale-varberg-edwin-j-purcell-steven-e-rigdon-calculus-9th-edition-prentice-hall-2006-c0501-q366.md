---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q366"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 45
question_label: "10.3 Exercise 45"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q366.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$4x^2 + xy + 4y^2 = 56$$

## Hint

Since $A = C$, the rotation angle is $45^\circ$.

## Solution

Here $A = 4$, $B = 1$ and $C = 4$, so

$$\cot 2\theta = \frac{4-4}{1} = 0, \qquad \theta = \frac{\pi}{4}.$$

With $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$,

$$4x^2 + xy + 4y^2 = \frac{4(u-v)^2 + (u^2-v^2) + 4(u+v)^2}{2} = \frac{9u^2 + 7v^2}{2}.$$

The equation becomes

$$9u^2 + 7v^2 = 112, \qquad \frac{u^2}{112/9} + \frac{v^2}{16} = 1.$$

The graph is an ellipse centered at the origin, with the $u$-axis along $y = x$ and the $v$-axis along $y = -x$. Its semi-axis along $u$ is $\frac{\sqrt{112}}{3}$ and along $v$ it is $4$.
