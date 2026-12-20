---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q004"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 4
question_label: "14.3 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q004.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = (35x^4 - 3x^2y^4 + y^9)\mathbf{i} - (4x^3y^3 - 9xy^8)\mathbf{j}$

## Hint

The minus sign in front of the $\mathbf{j}$-component multiplies the whole parenthesis. Check the cross partials before integrating.

## Solution

Here $M = 35x^4 - 3x^2y^4 + y^9$ and $N = -(4x^3y^3 - 9xy^8) = -4x^3y^3 + 9xy^8$, so
$$\frac{\partial M}{\partial y} = -12x^2y^3 + 9y^8, \qquad \frac{\partial N}{\partial x} = -12x^2y^3 + 9y^8.$$
The field is conservative. Integrating $M$ in $x$,
$$f(x, y) = 7x^5 - x^3y^4 + xy^9 + g(y).$$
Then $f_y = -4x^3y^3 + 9xy^8 + g'(y)$ equals $N$, so $g'(y) = 0$. Hence
$$f(x, y) = 7x^5 - x^3y^4 + xy^9 + C.$$
