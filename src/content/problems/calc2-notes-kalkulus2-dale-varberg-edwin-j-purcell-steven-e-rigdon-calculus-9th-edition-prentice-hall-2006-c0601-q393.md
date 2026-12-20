---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q393"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 4
question_label: "12.3 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q393.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, find the indicated limit or state that it does not exist.

$$\lim_{(x,y)\to(1,2)}\frac{x^3-3x^2y+3xy^2-y^3}{y-2x^2}$$

## Hint

The numerator is $(x-y)^3$. Check what the denominator does near the point.

## Solution

The numerator is $(x-y)^3$, which tends to $(1-2)^3 = -1$, while

$$y-2x^2 \to 2-2 = 0.$$

The quotient is unbounded near $(1,2)$: for example along $y = x+1$,

$$\frac{(x-y)^3}{y-2x^2} = \frac{-1}{x+1-2x^2} = \frac{1}{(2x+1)(x-1)},$$

which tends to $\pm\infty$ as $x\to 1$. Hence the limit does not exist.
