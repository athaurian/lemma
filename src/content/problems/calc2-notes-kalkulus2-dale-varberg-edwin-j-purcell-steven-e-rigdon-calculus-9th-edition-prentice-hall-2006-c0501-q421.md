---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q421"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 31
question_label: "10.4 Exercise 31"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q421.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31-34, find the equation of the tangent line to the given curve at the given value of $t$ without eliminating the parameter. Make a sketch.

31. $x = t^2$, $y = t^3$; $t = 2$

## Hint

Compute the point from $x(2)$ and $y(2)$, and the slope from $\frac{dy/dx}{dt}$ evaluated at $t = 2$. Then use point-slope form.

## Solution

The point of tangency is $(x(2), y(2)) = (4, 8)$, and
$$\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3t}{2},$$
so the slope at $t = 2$ is $3$. The tangent line is
$$y - 8 = 3(x - 4), \qquad\text{that is}\qquad y = 3x - 4.$$
Sketch: the curve $y^2 = x^3$ (the semicubical parabola, $x \ge 0$) has a cusp at the origin and rises steeply to the right. The point $(4, 8)$ lies on the upper branch, and the tangent line $y = 3x - 4$ touches it there.
