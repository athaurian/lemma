---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 5
question_label: "4.5 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q111.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$f(x) = 2+|x|$; $[-2,1]$

## Hint

Split $|x|$ at $0$: on $[-2,0]$ it is $-x$, on $[0,1]$ it is $x$.

## Solution

$$\int_{-2}^{1}(2+|x|)\,dx = \int_{-2}^{1}2\,dx + \int_{-2}^{0}(-x)\,dx + \int_0^1 x\,dx = 6 + 2 + \frac12 = \frac{17}{2}.$$
$$\bar f = \frac{1}{1-(-2)}\cdot\frac{17}{2} = \boxed{\frac{17}{6}}.$$
