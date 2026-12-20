---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q379"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 58
question_label: "10.3 Exercise 58"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q379.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Transform the equation $x^{1/2} + y^{1/2} = a^{1/2}$ by a rotation of axes through $45^\circ$ and then square twice to eliminate radicals on variables. Identify the corresponding curve.

## Hint

With $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$ we have $x + y = \sqrt{2}u$ and $xy = \frac{u^2-v^2}{2}$.

## Solution

For a rotation through $45^\circ$,

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}}, \qquad x + y = \sqrt{2}u, \qquad xy = \frac{u^2-v^2}{2}.$$

Squaring $x^{1/2} + y^{1/2} = a^{1/2}$ once gives

$$x + y + 2\sqrt{xy} = a, \qquad \sqrt{2}u + 2\sqrt{\frac{u^2-v^2}{2}} = a.$$

Isolate the radical and square again.

$$2\sqrt{\frac{u^2-v^2}{2}} = a - \sqrt{2}u$$

$$\frac{4(u^2-v^2)}{2} = a^2 - 2\sqrt{2}au + 2u^2$$

$$2u^2 - 2v^2 = a^2 - 2\sqrt{2}au + 2u^2$$

$$-2v^2 = a^2 - 2\sqrt{2}au$$

$$v^2 = \sqrt{2}au - \frac{a^2}{2} = \sqrt{2}a\left(u - \frac{a}{2\sqrt{2}}\right)$$

This is a parabola with vertex at $\left(\frac{a}{2\sqrt{2}}, 0\right)$ that opens in the positive $u$-direction. Because $x \ge 0$ and $y \ge 0$, the corresponding curve is the arc of this parabola in the first quadrant, lying along the line $y = x$.
