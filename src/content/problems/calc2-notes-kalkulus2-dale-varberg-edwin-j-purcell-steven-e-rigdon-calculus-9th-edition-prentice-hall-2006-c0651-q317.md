---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 317
question_label: "13.2 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q317.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

14. $\displaystyle\int_0^1\int_0^2 \frac{y}{1+x^2}\,dy\,dx$

## Hint

The integrand separates as $y\cdot\frac{1}{1+x^2}$.

## Solution

The inner integral is
$$\int_0^2 \frac{y}{1+x^2}\,dy = \frac{1}{1+x^2}\left[\frac{y^2}{2}\right]_0^2 = \frac{2}{1+x^2}.$$
Then
$$\int_0^1 \frac{2}{1+x^2}\,dx = 2\big[\arctan x\big]_0^1 = 2\cdot\frac{\pi}{4} = \frac{\pi}{2}.$$
