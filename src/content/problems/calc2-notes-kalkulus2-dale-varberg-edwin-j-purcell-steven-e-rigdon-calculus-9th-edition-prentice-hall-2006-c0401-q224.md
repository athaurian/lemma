---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q224"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "7.4 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q224.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{x\,dx}{\sqrt{4x-x^{2}}}$$

## Hint

Complete the square, then write $x = (x-2)+2$ and split.

## Solution

Since $4x-x^{2} = 4-(x-2)^{2}$, let $u = x-2$. Then $x = u+2$ and $du = dx$, so

$$\int\frac{x\,dx}{\sqrt{4x-x^{2}}} = \int\frac{u+2}{\sqrt{4-u^{2}}}\,du = \int\frac{u\,du}{\sqrt{4-u^{2}}}+2\int\frac{du}{\sqrt{4-u^{2}}}.$$

The first integral is $-\sqrt{4-u^{2}}$ (substitute $w = 4-u^{2}$), and the second is $2\arcsin(u/2)$. Hence

$$\int\frac{x\,dx}{\sqrt{4x-x^{2}}} = -\sqrt{4-u^{2}}+2\arcsin\frac{u}{2}+C.$$

With $u = x-2$ and $4-u^{2} = 4x-x^{2}$,

$$\boxed{\int\frac{x\,dx}{\sqrt{4x-x^{2}}} = -\sqrt{4x-x^{2}}+2\arcsin\frac{x-2}{2}+C}.$$
