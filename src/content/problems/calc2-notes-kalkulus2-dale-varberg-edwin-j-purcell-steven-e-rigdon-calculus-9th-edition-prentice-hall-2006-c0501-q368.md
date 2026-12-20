---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q368"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 47
question_label: "10.3 Exercise 47"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q368.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 43–48, eliminate the cross-product term by a suitable rotation of axes and then, if necessary, translate axes (complete the squares) to put the equation in standard form. Finally, graph the equation showing the rotated axes.

$$-\frac{1}{2}x^2 + 7xy - \frac{1}{2}y^2 - 6\sqrt{2}x - 6\sqrt{2}y = 0$$

## Hint

Since $A = C = -\frac{1}{2}$, the rotation angle is $45^\circ$, and a translation remains afterward.

## Solution

Here $A = -\frac{1}{2}$, $B = 7$ and $C = -\frac{1}{2}$, so

$$\cot 2\theta = \frac{-\frac{1}{2}+\frac{1}{2}}{7} = 0, \qquad \theta = \frac{\pi}{4}.$$

With $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$,

$$-\frac{1}{2}x^2 + 7xy - \frac{1}{2}y^2 = 3u^2 - 4v^2,$$

and

$$-6\sqrt{2}x - 6\sqrt{2}y = -6\sqrt{2} \cdot \frac{2u}{\sqrt{2}} = -12u.$$

The equation becomes

$$3u^2 - 4v^2 - 12u = 0.$$

Complete the square in $u$.

$$3(u-2)^2 - 12 - 4v^2 = 0, \qquad \frac{(u-2)^2}{4} - \frac{v^2}{3} = 1.$$

With the translation $r = u-2$ the hyperbola is $\frac{r^2}{4} - \frac{v^2}{3} = 1$. Its center is the point $(u,v) = (2,0)$, which is $(\sqrt{2}, \sqrt{2})$ in the original coordinates. The transverse axis runs along $y = x$ and the conjugate axis along $y = -x$.
