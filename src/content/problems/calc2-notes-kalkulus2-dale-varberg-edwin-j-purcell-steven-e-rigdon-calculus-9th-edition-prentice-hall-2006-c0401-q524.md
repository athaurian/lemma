---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q524"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 50
question_label: "7.6 Exercise 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q524.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $c$ so that

$$\int_{-c}^{c} \frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 0.95. \quad \text{Hint: Use symmetry.}$$

## Hint

Use symmetry to write the integral as twice an integral from 0 to $c$, then use the error function.

## Solution

By symmetry,

$$\int_{-c}^{c}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = 2\int_0^{c}\frac{1}{\sqrt{2\pi}}e^{-x^2/2}\,dx = \operatorname{erf}\frac{c}{\sqrt2} = 0.95.$$

Hence $c = \sqrt2\,\operatorname{erf}^{-1}(0.95)$, so

$$\boxed{c \approx 1.959964}$$
