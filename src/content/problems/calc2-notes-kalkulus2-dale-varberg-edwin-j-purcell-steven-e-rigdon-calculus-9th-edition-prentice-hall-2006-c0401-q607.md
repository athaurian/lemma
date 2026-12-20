---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q607"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 45
question_label: "7.7 Sample Test Problem 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q607.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the length of the curve $y = x^2/16$ from $x = 0$ to $x = 4$.

## Hint

Use $L = \int_a^b\sqrt{1+(y')^2}\,dx$ with $y' = x/8$.

## Solution

With $y' = x/8$,

$$L = \int_0^4\sqrt{1+\frac{x^2}{64}}\,dx = 8\int_0^{1/2}\sqrt{1+u^2}\,du,$$

where $u = x/8$. Using $\int\sqrt{1+u^2}\,du = \frac{u}{2}\sqrt{1+u^2}+\frac12\ln\left(u+\sqrt{1+u^2}\right)$,

$$L = 8\left[\frac{\sqrt5}{8}+\frac12\ln\frac{1+\sqrt5}{2}\right] = \boxed{\sqrt5+4\ln\frac{1+\sqrt5}{2}}$$
