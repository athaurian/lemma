---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q219"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 19
question_label: "7.4 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q219.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, use the method of completing the square, along with a trigonometric substitution if needed, to evaluate each integral.

$$\int\frac{3x}{\sqrt{x^{2}+2x+5}}\,dx$$

## Hint

Write $3x = \frac{3}{2}(2x+2)-3$ and split into two integrals.

## Solution

Since $x^{2}+2x+5 = (x+1)^{2}+4$, write $3x = \frac{3}{2}(2x+2)-3$. Then

$$\int\frac{3x}{\sqrt{x^{2}+2x+5}}\,dx = \frac{3}{2}\int\frac{2x+2}{\sqrt{x^{2}+2x+5}}\,dx-3\int\frac{dx}{\sqrt{x^{2}+2x+5}}.$$

The first integral has the form $\int du/\sqrt{u}$ with $u = x^{2}+2x+5$, so it equals $2\sqrt{u}$. The second is standard after completing the square: $\ln\left(x+1+\sqrt{x^{2}+2x+5}\right)$. Hence

$$\boxed{\int\frac{3x}{\sqrt{x^{2}+2x+5}}\,dx = 3\sqrt{x^{2}+2x+5}-3\ln\left(x+1+\sqrt{x^{2}+2x+5}\right)+C}.$$
