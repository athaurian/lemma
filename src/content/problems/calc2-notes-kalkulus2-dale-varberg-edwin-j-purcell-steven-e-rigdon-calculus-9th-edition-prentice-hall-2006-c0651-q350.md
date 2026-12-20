---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 350
question_label: "13.3 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q350.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

5. $\displaystyle\int_{1}^{3}\int_{-y}^{2y}xe^{x^{2}}\,dx\,dy$

## Hint

The inner integral is $\frac{1}{2}e^{x^{2}}$ evaluated from $-y$ to $2y$.

## Solution

$$\int_{1}^{3}\int_{-y}^{2y}xe^{x^{2}}\,dx\,dy=\frac{1}{2}\int_{1}^{3}\left(e^{4y^{2}}-e^{y^{2}}\right)dy.$$
The remaining integral is not elementary. In terms of the imaginary error function,
$$\frac{\sqrt{\pi}}{8}\left(\operatorname{erfi}(6)-2\operatorname{erfi}(3)+2\operatorname{erfi}(1)-\operatorname{erfi}(2)\right)\approx 9.11\times 10^{13}.$$
