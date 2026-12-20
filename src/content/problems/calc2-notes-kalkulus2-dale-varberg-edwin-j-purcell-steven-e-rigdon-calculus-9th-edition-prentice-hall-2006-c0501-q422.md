---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q422"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 32
question_label: "10.4 Exercise 32"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q422.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31-34, find the equation of the tangent line to the given curve at the given value of $t$ without eliminating the parameter. Make a sketch.

32. $x = 3t$, $y = 8t^3$; $t = -\frac{1}{2}$

## Hint

Evaluate the point at $t = -\frac{1}{2}$ and the slope $\frac{dy/dt}{dx/dt}$ at the same value. Then write the point-slope equation.

## Solution

The point is $\left(-\frac{3}{2}, -1\right)$, and
$$\frac{dy}{dx} = \frac{24t^2}{3} = 8t^2,$$
so the slope at $t = -\frac{1}{2}$ is $2$. The tangent line is
$$y + 1 = 2\left(x + \frac{3}{2}\right), \qquad\text{that is}\qquad y = 2x + 2.$$
Sketch: the curve is a cubic passing through the origin, symmetric under $(x, y) \mapsto (-x, -y)$. The point $\left(-\frac{3}{2}, -1\right)$ is on its lower-left branch, and the tangent line there has slope $2$.
