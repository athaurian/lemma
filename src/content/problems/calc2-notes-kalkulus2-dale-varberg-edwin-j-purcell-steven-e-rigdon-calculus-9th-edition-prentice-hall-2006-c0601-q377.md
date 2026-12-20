---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q377"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 34
question_label: "12.2 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q377.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A function of two variables that satisfies Laplace's Equation,

$$\frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} = 0,$$

is said to be harmonic. Show that the functions defined in Problems 33 and 34 are harmonic functions.

$$f(x,y) = \ln(4x^2+4y^2)$$

## Hint

Differentiate twice in each variable and add.

## Solution

$$f_x = \frac{8x}{4x^2+4y^2} = \frac{2x}{x^2+y^2} \implies f_{xx} = \frac{2(y^2-x^2)}{(x^2+y^2)^2},$$

$$f_y = \frac{2y}{x^2+y^2} \implies f_{yy} = \frac{2(x^2-y^2)}{(x^2+y^2)^2}.$$

Hence $f_{xx}+f_{yy} = 0$: the function is harmonic (away from the origin).
