---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 87
question_label: "7.2 Exercise 87"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result from Problem 86 to evaluate

$$\int (3x^4 + 2x^2)e^x \, dx$$

## Hint

Apply $\int e^xP(x)dx = e^x\left(P - P' + P'' - P''' + \cdots\right)$ with $P(x) = 3x^4 + 2x^2$.

## Solution

Let $P(x) = 3x^4 + 2x^2$. Then

$$P'(x) = 12x^3 + 4x, \quad P''(x) = 36x^2 + 4, \quad P'''(x) = 72x, \quad P^{(4)}(x) = 72.$$

By Problem 86,

$$\int e^xP(x)\,dx = e^x\left(P - P' + P'' - P''' + P^{(4)}\right) + C.$$

Therefore

$$\int (3x^4 + 2x^2)e^x \, dx = e^x\left[(3x^4 + 2x^2) - (12x^3 + 4x) + (36x^2 + 4) - 72x + 72\right] + C,$$

that is,

$$\boxed{\int (3x^4 + 2x^2)e^x \, dx = e^x\left(3x^4 - 12x^3 + 38x^2 - 76x + 76\right) + C}.$$

