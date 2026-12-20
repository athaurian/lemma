---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q75"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 36
question_label: "13.5 Exercise 36"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q75.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the lamina of Example 3, find the equation of the balance line that makes an angle of $135^\circ$ with the positive $x$-axis (see Problem 35). Write your answer in the form $Ax+By=C$.

## Hint

Example 3 gives the center of mass of the quarter disk of radius $a$ with density proportional to the distance from the center. A line at $135^\circ$ has slope $-1$.

## Solution

For the lamina of Example 3 (a quarter disk of radius $a$ with $\delta=kr$), the center of mass is $(\bar{x},\bar{y})$ with $$\bar{x}=\frac{M_y}{m}=\frac{k a^4/4}{k\pi a^3/6} = \frac{3a}{2\pi}, \qquad \bar{y}=\frac{3a}{2\pi}.$$ A line making an angle of $135^\circ$ with the positive $x$-axis has slope $-1$, so the balance line through the center of mass is $$y-\frac{3a}{2\pi} = -\left(x-\frac{3a}{2\pi}\right),$$ that is, $\boxed{x+y = \frac{3a}{\pi}}$ (so $A=B=1$, $C=3a/\pi$).
