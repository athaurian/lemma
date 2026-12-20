---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q001"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 1
question_label: "14.3 Exercise 1"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q001.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 756)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = (10x - 7y)\mathbf{i} - (7x - 2y)\mathbf{j}$

## Hint

Check that $\partial M/\partial y = \partial N/\partial x$. If it holds, integrate $M$ in $x$ and determine the remaining function of $y$ from $N$.

## Solution

Here $M = 10x - 7y$ and $N = -(7x - 2y)$, so
$$\frac{\partial M}{\partial y} = -7, \qquad \frac{\partial N}{\partial x} = -7.$$
The field is conservative. Integrate $M$ in $x$:
$$f(x, y) = \int (10x - 7y)\,dx = 5x^2 - 7xy + g(y).$$
Then $f_y = -7x + g'(y) = -(7x - 2y)$ gives $g'(y) = 2y$, so $g(y) = y^2$. Hence
$$f(x, y) = 5x^2 - 7xy + y^2 + C.$$
