---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q457"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 29
question_label: "12.4 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Plot the graph of $f(x,y) = -|xy|$ together with its gradient field.

(a) Based on this and Figures 5 and 6, make a conjecture about the direction in which a gradient vector points.

(b) Is $f$ differentiable at the origin? Justify your answer.

## Hint

The graph has ridges along the axes. For (b) test the definition of differentiability at $(0,0)$.

## Solution

The graph of $-|xy|$ consists of four bowl-shaped pieces, one in each quadrant, glued along the axes with creases.

(a) The gradient vectors point in the direction of steepest ascent of $f$: perpendicular to the level curves, toward the side where $f$ increases, and with length equal to that maximal rate of increase.

(b) At the origin, $f_x(0,0) = 0$ and $f_y(0,0) = 0$, since $f(h,0) = 0$ along the $x$-axis. The function is differentiable there because

$$\frac{|f(h,k)-f(0,0)-0|}{\sqrt{h^2+k^2}} = \frac{|hk|}{\sqrt{h^2+k^2}} \le \frac{(h^2+k^2)/2}{\sqrt{h^2+k^2}} = \frac{\sqrt{h^2+k^2}}{2} \to 0.$$

So yes, $f$ is differentiable at the origin (though not on the axes away from it, where the partials fail).
