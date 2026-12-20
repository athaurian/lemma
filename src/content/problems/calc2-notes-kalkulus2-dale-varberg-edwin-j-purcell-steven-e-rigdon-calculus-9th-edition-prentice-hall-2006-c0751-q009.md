---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q009"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 9
question_label: "14.3 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q009.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y, z) = 3x^2\mathbf{i} + 6y^2\mathbf{j} + 9z^2\mathbf{k}$

## Hint

For a field in three variables, all three pairs of cross partials must match: $M_y = N_x$, $M_z = P_x$, $N_z = P_y$.

## Solution

With $M = 3x^2$, $N = 6y^2$, $P = 9z^2$,
$$\frac{\partial M}{\partial y} = 0 = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = 0 = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = 0 = \frac{\partial P}{\partial y}.$$
The field is conservative. Integrating each component,
$$f(x, y, z) = x^3 + 2y^3 + 3z^3 + C.$$
