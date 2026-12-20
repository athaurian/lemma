---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q310"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 310
question_label: "13.2 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q310.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

7. $\displaystyle\int_0^\pi\int_0^1 x\sin y\,dx\,dy$

## Hint

The variables separate: $\int_0^\pi\int_0^1 x\sin y\,dx\,dy = \left(\int_0^1 x\,dx\right)\left(\int_0^\pi \sin y\,dy\right)$.

## Solution

The integrand is a product $x\sin y$ and the limits are constant, so
$$\int_0^\pi\int_0^1 x\sin y\,dx\,dy = \left(\int_0^1 x\,dx\right)\left(\int_0^\pi \sin y\,dy\right) = \frac{1}{2}\cdot\big[-\cos y\big]_0^\pi = \frac{1}{2}(1+1) = 1.$$
