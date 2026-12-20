---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps121"
question_number: 39
question_label: "12.1 Exercise 39"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q336.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 633 / book p. 624)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the domain of each function.

(a) $f(w,x,y,z) = \dfrac{1}{\sqrt{w^2+x^2+y^2+z^2}}$

(b) $g(x_1,x_2,\dots,x_n) = \exp(-x_1^2-x_2^2-\cdots-x_n^2)$

(c) $h(x_1,x_2,\dots,x_n) = \sqrt{1-(x_1^2+x_2^2+\cdots+x_n^2)}$

## Hint

(a) The denominator must be nonzero. (b) The exponential is defined everywhere. (c) The radicand must be nonnegative.

## Solution

(a) The denominator $\sqrt{w^2+x^2+y^2+z^2}$ vanishes only at the origin, so the domain is all of $\mathbb{R}^4$ except $(0,0,0,0)$.

(b) The exponential is defined for every real input, so the domain is all of $\mathbb{R}^n$.

(c) We need $x_1^2+\cdots+x_n^2 \le 1$: the closed unit ball in $\mathbb{R}^n$.
