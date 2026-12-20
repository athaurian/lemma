---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 327
question_label: "13.2 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, find the volume under the surface in each figure.

24. $z=5xy\,e^{-x^2}$ over the rectangle $0\le x\le 2$, $0\le y\le 2$.

## Hint

The integrand factors as $(5xe^{-x^2})\cdot y$, so the double integral is a product of two single integrals.

## Solution

The solid is bounded above by $z=5xy\,e^{-x^2}$ and below by $R=[0,2]\times[0,2]$. Its volume is
$$V = \int_0^2\int_0^2 5xy\,e^{-x^2}\,dy\,dx = 5\left(\int_0^2 xe^{-x^2}\,dx\right)\left(\int_0^2 y\,dy\right).$$
Now $\int_0^2 xe^{-x^2}\,dx = \Big[-\frac{1}{2}e^{-x^2}\Big]_0^2 = \frac{1-e^{-4}}{2}$ and $\int_0^2 y\,dy = 2$, so
$$V = 5\cdot\frac{1-e^{-4}}{2}\cdot 2 = 5(1-e^{-4}).$$
