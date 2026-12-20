---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q351"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 351
question_label: "13.3 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q351.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

6. $\displaystyle\int_{1}^{5}\int_{0}^{x}\frac{3}{x^{2}+y^{2}}\,dy\,dx$

## Hint

$\int\frac{dy}{x^{2}+y^{2}}=\frac{1}{x}\tan^{-1}(y/x)$.

## Solution

$$\int_{1}^{5}\int_{0}^{x}\frac{3}{x^{2}+y^{2}}\,dy\,dx=3\int_{1}^{5}\frac{1}{x}\left[\tan^{-1}\frac{y}{x}\right]_{0}^{x}dx=3\int_{1}^{5}\frac{\pi}{4x}dx=\frac{3\pi}{4}\ln 5.$$
