---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q369"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 48
question_label: "10.3 Exercise 48"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q369.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$\frac{1}{3}x^2 + xy + \frac{1}{3}y^2 + \sqrt{2}x + \sqrt{2}y = 13$$

## Hint

Since $A = C = \frac{1}{3}$, the rotation angle is $45^\circ$, and a translation remains afterward.

## Solution

Here $A = \frac{1}{3}$, $B = 1$ and $C = \frac{1}{3}$, so

$$\cot 2\theta = \frac{\frac{1}{3}-\frac{1}{3}}{1} = 0, \qquad \theta = \frac{\pi}{4}.$$

With $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$,

$$\frac{1}{3}x^2 + xy + \frac{1}{3}y^2 = \frac{5}{6}u^2 - \frac{1}{6}v^2,$$

and

$$\sqrt{2}x + \sqrt{2}y = \sqrt{2} \cdot \frac{2u}{\sqrt{2}} = 2u.$$

The equation becomes

$$\frac{5}{6}u^2 - \frac{1}{6}v^2 + 2u = 13, \qquad 5u^2 - v^2 + 12u = 78.$$

Complete the square in $u$.

$$5\left(u+\frac{6}{5}\right)^2 - \frac{36}{5} - v^2 = 78, \qquad 5\left(u+\frac{6}{5}\right)^2 - v^2 = \frac{426}{5}$$

$$\frac{\left(u+\frac{6}{5}\right)^2}{426/25} - \frac{v^2}{426/5} = 1$$

With the translation $r = u+\frac{6}{5}$ the hyperbola is $\frac{r^2}{426/25} - \frac{v^2}{426/5} = 1$. Its center is $(u,v) = \left(-\frac{6}{5}, 0\right)$, which is $\left(-\frac{3\sqrt{2}}{5}, -\frac{3\sqrt{2}}{5}\right)$ in the original coordinates. The transverse axis runs along $y = x$.
