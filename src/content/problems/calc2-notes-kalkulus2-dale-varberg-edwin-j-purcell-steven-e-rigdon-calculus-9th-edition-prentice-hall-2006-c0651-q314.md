---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 314
question_label: "13.2 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q314.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

11. $\displaystyle\int_0^3\int_0^1 2x\sqrt{x^2+y}\,dx\,dy$

## Hint

Substitute $u=x^2+y$ in the inner integral, then integrate the resulting powers of $y$ term by term.

## Solution

For fixed $y$ the inner integral is
$$\int_0^1 2x\sqrt{x^2+y}\,dx = \left[\frac{2}{3}(x^2+y)^{3/2}\right]_0^1 = \frac{2}{3}\left[(1+y)^{3/2}-y^{3/2}\right].$$
Hence
$$\int_0^3 \frac{2}{3}\left[(1+y)^{3/2}-y^{3/2}\right]dy = \frac{2}{3}\cdot\frac{2}{5}\left[(1+y)^{5/2}-y^{5/2}\right]_0^3 = \frac{4}{15}\left(32-1-9\sqrt{3}\right) = \frac{4(31-9\sqrt{3})}{15}.$$
