---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q364"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 43
question_label: "10.3 Exercise 43"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q364.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$x^2 + xy + y^2 = 6$$

## Hint

The rotation angle satisfies $\cot 2\theta = \frac{A-C}{B}$.

## Solution

Here $A = 1$, $B = 1$ and $C = 1$, so

$$\cot 2\theta = \frac{A-C}{B} = 0, \qquad 2\theta = \frac{\pi}{2}, \qquad \theta = \frac{\pi}{4}.$$

With $\cos\theta = \sin\theta = \frac{1}{\sqrt{2}}$ the rotation formulas are

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}}.$$

Substituting,

$$x^2 + xy + y^2 = \frac{(u-v)^2 + (u-v)(u+v) + (u+v)^2}{2} = \frac{3u^2 + v^2}{2}.$$

The equation becomes

$$3u^2 + v^2 = 12, \qquad \frac{u^2}{4} + \frac{v^2}{12} = 1.$$

The graph is an ellipse centered at the origin. The $u$-axis, obtained by turning the $x$-axis through $45^\circ$, is the line $y = x$, and the $v$-axis is the line $y = -x$. The ellipse has semi-axis $2$ along $u$ and semi-axis $2\sqrt{3}$ along $v$.
