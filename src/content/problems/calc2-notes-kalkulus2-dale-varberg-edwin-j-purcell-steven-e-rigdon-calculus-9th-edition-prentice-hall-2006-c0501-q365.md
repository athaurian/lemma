---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 44
question_label: "10.3 Exercise 44"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$3x^2 + 10xy + 3y^2 + 10 = 0$$

## Hint

Since $A = C$, the rotation angle is $45^\circ$ again.

## Solution

Here $A = 3$, $B = 10$ and $C = 3$, so

$$\cot 2\theta = \frac{3-3}{10} = 0, \qquad \theta = \frac{\pi}{4}.$$

With $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$,

$$3x^2 + 10xy + 3y^2 = \frac{3(u-v)^2 + 10(u^2-v^2) + 3(u+v)^2}{2} = 8u^2 - 2v^2.$$

The equation becomes

$$8u^2 - 2v^2 = -10, \qquad \frac{v^2}{5} - \frac{u^2}{5/4} = 1.$$

The graph is a hyperbola centered at the origin, with the $u$-axis along $y = x$ and the $v$-axis along $y = -x$. It opens along the $v$-axis.
