---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q298"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 54
question_label: "10.2 Exercise 54"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q298.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equations of the tangent lines to the ellipse $x^2 + 2y^2 - 2 = 0$ that are parallel to the line

$$3x - 3\sqrt{2}y - 7 = 0.$$

## Hint

Write the ellipse as $\frac{x^2}{2} + y^2 = 1$ and the line as $y = \frac{x}{\sqrt{2}} - \frac{7}{3\sqrt{2}}$ to read off the slope. A tangent to $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with slope $m$ is $y = mx \pm \sqrt{a^2m^2 + b^2}$.

## Solution

The ellipse is

$$\frac{x^2}{2} + \frac{y^2}{1} = 1,$$

and the given line is

$$y = \frac{x}{\sqrt{2}} - \frac{7}{3\sqrt{2}},$$

so the required slope is $m = \frac{1}{\sqrt{2}}$. For the ellipse with $a^2 = 2$, $b^2 = 1$, the tangents of slope $m$ are

$$y = mx \pm \sqrt{a^2m^2 + b^2} = \frac{x}{\sqrt{2}} \pm \sqrt{2\cdot\frac{1}{2} + 1} = \frac{x}{\sqrt{2}} \pm \sqrt{2}.$$

Multiplying by $\sqrt{2}$:

$$\sqrt{2}\,y = x \pm 2, \qquad \text{that is, } x - \sqrt{2}\,y = 2 \text{ or } x - \sqrt{2}\,y = -2.$$
