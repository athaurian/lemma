---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q002"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 2
question_label: "14.3 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q002.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 756)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = (12x^2 + 3y^2 + 5y)\mathbf{i} + (6xy - 3y^2 + 5x)\mathbf{j}$

## Hint

Compute both cross partials. When they agree, integrate the $\mathbf{i}$-component in $x$ and match the $\mathbf{j}$-component.

## Solution

With $M = 12x^2 + 3y^2 + 5y$ and $N = 6xy - 3y^2 + 5x$,
$$\frac{\partial M}{\partial y} = 6y + 5, \qquad \frac{\partial N}{\partial x} = 6y + 5.$$
The field is conservative. Integrating $M$ in $x$,
$$f(x, y) = 4x^3 + 3xy^2 + 5xy + g(y).$$
Then $f_y = 6xy + 5x + g'(y) = 6xy - 3y^2 + 5x$, so $g'(y) = -3y^2$ and $g(y) = -y^3$. Hence
$$f(x, y) = 4x^3 + 3xy^2 + 5xy - y^3 + C.$$
