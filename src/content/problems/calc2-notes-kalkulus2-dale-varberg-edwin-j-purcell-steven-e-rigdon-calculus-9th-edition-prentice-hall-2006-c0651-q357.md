---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q357"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 357
question_label: "13.3 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q357.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

12. $\displaystyle\int_{1}^{2}\int_{x}^{x^{2}}\frac{y^{2}}{x}\,dy\,dx$

## Hint

The inner integral is $\frac{x^{6}-x^{3}}{3x}$.

## Solution

$$\int_{1}^{2}\int_{x}^{x^{2}}\frac{y^{2}}{x}\,dy\,dx=\frac{1}{3}\int_{1}^{2}\left(x^{5}-x^{2}\right)dx=\frac{1}{3}\left[\frac{x^{6}}{6}-\frac{x^{3}}{3}\right]_{1}^{2}=\frac{1}{3}\left(\frac{64}{6}-\frac{8}{3}-\frac{1}{6}+\frac{1}{3}\right)=\frac{49}{18}.$$
