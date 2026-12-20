---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 22
question_label: "7.4 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{dx}{\sqrt{16+6x-x^{2}}}$$

## Hint

Complete the square: $16+6x-x^{2} = 25-(x-3)^{2}$.

## Solution

Complete the square:

$$16+6x-x^{2} = 16-(x^{2}-6x) = 16-(x-3)^{2}+9 = 25-(x-3)^{2}.$$

With $u = x-3$, $du = dx$,

$$\int\frac{dx}{\sqrt{16+6x-x^{2}}} = \int\frac{du}{\sqrt{25-u^{2}}} = \arcsin\frac{u}{5}+C.$$

Therefore

$$\boxed{\int\frac{dx}{\sqrt{16+6x-x^{2}}} = \arcsin\frac{x-3}{5}+C}.$$
