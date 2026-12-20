---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q361"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 18
question_label: "12.2 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q361.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, verify that

$$\frac{\partial^2 f}{\partial y\partial x} = \frac{\partial^2 f}{\partial x\partial y}$$

$$f(x,y) = (x^3+y^2)^5$$

## Hint

Use the chain rule twice.

## Solution

$$f_x = 15x^2(x^3+y^2)^4 \implies f_{xy} = 120x^2y(x^3+y^2)^3,$$

$$f_y = 10y(x^3+y^2)^4 \implies f_{yx} = 120x^2y(x^3+y^2)^3.$$

They agree.
