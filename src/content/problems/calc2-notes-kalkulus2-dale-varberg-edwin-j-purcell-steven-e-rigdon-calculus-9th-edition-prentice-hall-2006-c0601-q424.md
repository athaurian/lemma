---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q424"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 35
question_label: "12.3 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that

$$\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$$

does not exist by considering one path to the origin along the $x$-axis and another path along the line $y = x$.

## Hint

Evaluate the expression on each path.

## Solution

Along the $x$-axis ($y=0$, $x\to 0$):

$$\frac{x\cdot 0}{x^2+0} = 0.$$

Along $y = x$ ($x\to 0$):

$$\frac{x^2}{2x^2} = \frac{1}{2}.$$

The two paths give different values, so the limit does not exist.
