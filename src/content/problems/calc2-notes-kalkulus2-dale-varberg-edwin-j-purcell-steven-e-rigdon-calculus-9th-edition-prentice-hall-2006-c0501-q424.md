---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q424"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 34
question_label: "10.4 Exercise 34"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q424.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31-34, find the equation of the tangent line to the given curve at the given value of $t$ without eliminating the parameter. Make a sketch.

34. $x = 2e^t$, $y = \frac{1}{3}e^{-t}$; $t = 0$

## Hint

The point at $t = 0$ is $(2, 1/3)$. Differentiate the exponential coordinates and form the ratio.

## Solution

The point is $\left(2, \frac{1}{3}\right)$, and
$$\frac{dy}{dx} = \frac{-\frac{1}{3}e^{-t}}{2e^t} = -\frac{1}{6}e^{-2t},$$
so the slope at $t = 0$ is $-\frac{1}{6}$. The tangent line is
$$y - \frac{1}{3} = -\frac{1}{6}(x - 2), \qquad\text{that is}\qquad y = -\frac{x}{6} + \frac{2}{3}.$$
Sketch: the curve satisfies $xy = \frac{2}{3}$, a hyperbola in the first quadrant. The point $(2, 1/3)$ lies on it, and the tangent line there has a small negative slope.
