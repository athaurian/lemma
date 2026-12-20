---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q423"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 33
question_label: "10.4 Exercise 33"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q423.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31-34, find the equation of the tangent line to the given curve at the given value of $t$ without eliminating the parameter. Make a sketch.

33. $x = 2\sec t$, $y = 2\tan t$; $t = -\frac{\pi}{6}$

## Hint

The curve satisfies $x^2 - y^2 = 4$. Evaluate the point and the slope $\frac{dy/dt}{dx/dt} = \frac{1}{\sin t}$ at $t = -\frac{\pi}{6}$.

## Solution

The point is
$$\left(2\sec\left(-\frac{\pi}{6}\right), 2\tan\left(-\frac{\pi}{6}\right)\right) = \left(\frac{4}{\sqrt{3}}, -\frac{2}{\sqrt{3}}\right).$$
Next,
$$\frac{dy}{dx} = \frac{2\sec^2 t}{2\sec t\tan t} = \frac{\sec t}{\tan t} = \frac{1}{\sin t},$$
so the slope at $t = -\frac{\pi}{6}$ is $-2$. The tangent line is
$$y + \frac{2}{\sqrt{3}} = -2\left(x - \frac{4}{\sqrt{3}}\right), \qquad\text{that is}\qquad y = -2x + 2\sqrt{3}.$$
Sketch: the parametrization traces the right branch of the hyperbola $x^2 - y^2 = 4$, and the point lies in the fourth quadrant of that branch.
