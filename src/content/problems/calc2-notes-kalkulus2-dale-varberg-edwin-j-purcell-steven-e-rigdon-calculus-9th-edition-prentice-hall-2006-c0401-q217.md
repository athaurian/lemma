---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "7.4 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q217.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{dx}{\sqrt{x^{2}+2x+5}}$$

## Hint

Complete the square: $x^{2}+2x+5 = (x+1)^{2}+4$.

## Solution

Complete the square:

$$x^{2}+2x+5 = (x+1)^{2}+4.$$

Let $u = x+1$, $du = dx$:

$$\int\frac{dx}{\sqrt{x^{2}+2x+5}} = \int\frac{du}{\sqrt{u^{2}+4}} = \ln\left(u+\sqrt{u^{2}+4}\right)+C.$$

Back-substitute $u = x+1$:

$$\boxed{\int\frac{dx}{\sqrt{x^{2}+2x+5}} = \ln\left(x+1+\sqrt{x^{2}+2x+5}\right)+C}.$$
