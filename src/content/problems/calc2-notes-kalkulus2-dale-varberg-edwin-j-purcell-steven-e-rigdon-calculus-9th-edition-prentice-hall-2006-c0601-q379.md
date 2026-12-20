---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q379"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 36
question_label: "12.2 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q379.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f(x,y) = \cos(2x^2-y^2)$, find $\partial^3f(x,y)/\partial y\,\partial x^2$.

## Hint

First differentiate twice in $x$, then once in $y$.

## Solution

Let $u = 2x^2-y^2$.

$$f_x = -4x\sin u \implies f_{xx} = -4\sin u - 16x^2\cos u.$$

Then

$$\frac{\partial}{\partial y}f_{xx} = -4\cos u\cdot(-2y) - 16x^2(-\sin u)\cdot(-2y) = 8y\cos u - 32x^2y\sin u.$$

That is,

$$\frac{\partial^3f}{\partial y\,\partial x^2} = 8y\cos(2x^2-y^2) - 32x^2y\sin(2x^2-y^2).$$
