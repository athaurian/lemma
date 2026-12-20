---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q006"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 6
question_label: "14.3 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q006.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y) = 4y^2\cos(xy^2)\mathbf{i} + 8x\cos(xy^2)\mathbf{j}$

## Hint

Remember the chain rule when differentiating $\cos(xy^2)$, and watch which factor is a $y$ and which is an $x$.

## Solution

With $M = 4y^2\cos(xy^2)$ and $N = 8x\cos(xy^2)$,
$$\frac{\partial M}{\partial y} = 8y\cos(xy^2) - 8xy^3\sin(xy^2), \qquad \frac{\partial N}{\partial x} = 8\cos(xy^2) - 8xy^2\sin(xy^2).$$
These are not equal, so $\mathbf{F}$ is not conservative.
