---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q340"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 340
question_label: "13.2 Exercise 37"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q340.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-39, evaluate each iterated integral.

37. $\displaystyle\int_{-2}^2\int_{-1}^1 |x^2y^3|\,dy\,dx$

## Hint

Use $|x^2y^3| = x^2|y|^3$ and factor the integral over the rectangle.

## Solution

Since $|x^2y^3| = x^2|y|^3$,
$$\int_{-2}^2\int_{-1}^1 |x^2y^3|\,dy\,dx = \left(\int_{-2}^2 x^2\,dx\right)\left(\int_{-1}^1 |y|^3\,dy\right).$$
Now $\int_{-2}^2 x^2\,dx = \frac{16}{3}$ and, by symmetry, $\int_{-1}^1 |y|^3\,dy = 2\int_0^1 y^3\,dy = \frac{1}{2}$. Hence
$$\frac{16}{3}\cdot\frac{1}{2} = \frac{8}{3}.$$
