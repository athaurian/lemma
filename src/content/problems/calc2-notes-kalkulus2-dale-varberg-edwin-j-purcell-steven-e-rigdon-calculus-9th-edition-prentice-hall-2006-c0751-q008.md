---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q008"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 8
question_label: "14.3 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q008.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = -e^{-x}\ln y\,\mathbf{i} + e^{-x}y^{-1}\mathbf{j}$

## Hint

Treat $y^{-1}$ as $1/y$. The logarithm suggests a potential of the form $e^{-x}\ln y$ up to sign.

## Solution

With $M = -e^{-x}\ln y$ and $N = e^{-x}y^{-1}$,
$$\frac{\partial M}{\partial y} = -\frac{e^{-x}}{y}, \qquad \frac{\partial N}{\partial x} = -e^{-x}y^{-1}.$$
The field is conservative. Integrating $M$ in $x$,
$$f(x, y) = e^{-x}\ln y + g(y).$$
Then $f_y = e^{-x}/y + g'(y) = N$, so $g'(y) = 0$ and
$$f(x, y) = e^{-x}\ln y + C.$$
