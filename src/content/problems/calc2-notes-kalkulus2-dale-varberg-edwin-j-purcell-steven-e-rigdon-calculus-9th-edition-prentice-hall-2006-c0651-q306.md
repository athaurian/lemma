---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 306
question_label: "13.2 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

3. $\displaystyle\int_0^2\int_1^3 x^2y\,dy\,dx$

## Hint

Integrate with respect to $y$ first, treating $x^2$ as a constant.

## Solution

The inner integral is
$$\int_1^3 x^2y\,dy = x^2\left[\frac{y^2}{2}\right]_1^3 = x^2\left(\frac{9}{2}-\frac{1}{2}\right) = 4x^2.$$
Then
$$\int_0^2 4x^2\,dx = 4\left[\frac{x^3}{3}\right]_0^2 = \frac{32}{3}.$$
