---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q005"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 5
question_label: "14.3 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q005.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = \left(\dfrac{6x^2}{5y^2}\right)\mathbf{i} - \left(\dfrac{4x^3}{5y^3}\right)\mathbf{j}$

## Hint

Differentiate the components as quotients and compare. The potential is a rational function of $x/y$.

## Solution

With $M = \dfrac{6x^2}{5y^2}$ and $N = -\dfrac{4x^3}{5y^3}$,
$$\frac{\partial M}{\partial y} = -\frac{12x^2}{5y^3}, \qquad \frac{\partial N}{\partial x} = -\frac{12x^2}{5y^3}.$$
The field is conservative. Integrating $M$ in $x$,
$$f(x, y) = \frac{2x^3}{5y^2} + g(y).$$
Then $f_y = -\dfrac{4x^3}{5y^3} + g'(y) = N$, so $g'(y) = 0$ and
$$f(x, y) = \frac{2x^3}{5y^2} + C.$$
