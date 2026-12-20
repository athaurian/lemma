---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "7.4 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\sqrt{5-4x-x^{2}}\,dx$$

## Hint

Complete the square: $5-4x-x^{2} = 9-(x+2)^{2}$, then substitute $u = x+2$.

## Solution

Complete the square:

$$5-4x-x^{2} = 5-(x^{2}+4x) = 5-(x+2)^{2}+4 = 9-(x+2)^{2}.$$

With $u = x+2$, $du = dx$, this is the standard form $\int\sqrt{a^{2}-u^{2}}\,du$ with $a = 3$:

$$\int\sqrt{9-u^{2}}\,du = \frac{u}{2}\sqrt{9-u^{2}}+\frac{9}{2}\arcsin\frac{u}{3}+C.$$

Back-substitute $u = x+2$ and $\sqrt{9-u^{2}} = \sqrt{5-4x-x^{2}}$:

$$\boxed{\int\sqrt{5-4x-x^{2}}\,dx = \frac{x+2}{2}\sqrt{5-4x-x^{2}}+\frac{9}{2}\arcsin\frac{x+2}{3}+C}.$$
