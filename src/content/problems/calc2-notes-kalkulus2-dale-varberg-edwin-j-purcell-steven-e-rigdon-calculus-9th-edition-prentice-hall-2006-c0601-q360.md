---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q360"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 17
question_label: "12.2 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q360.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, verify that

$$\frac{\partial^2 f}{\partial y\partial x} = \frac{\partial^2 f}{\partial x\partial y}$$

$$f(x,y) = 2x^3y^2-x^2y^5$$

## Hint

Compute $f_x$ and differentiate it in $y$. Then compute $f_y$ and differentiate it in $x$.

## Solution

$$f_x = 6x^2y^2-2xy^5 \implies f_{xy} = 12x^2y-10xy^4,$$

$$f_y = 4x^3y-5x^2y^4 \implies f_{yx} = 12x^2y-10xy^4.$$

The mixed partials agree, as Clairaut's theorem predicts for a polynomial.
