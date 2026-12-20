---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q358"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 358
question_label: "13.3 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q358.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

13. $\displaystyle\int_{0}^{2}\int_{0}^{\sqrt{4-x^{2}}}(x+y)\,dy\,dx$

## Hint

The inner region is a quarter disk of radius $2$ when $x\in[0,2]$.

## Solution

$$\int_{0}^{2}\int_{0}^{\sqrt{4-x^{2}}}(x+y)\,dy\,dx=\int_{0}^{2}\left[x\sqrt{4-x^{2}}+\frac{4-x^{2}}{2}\right]dx.$$
The first part is $-\frac{1}{3}\left[(4-x^{2})^{3/2}\right]_{0}^{2}=\frac{8}{3}$, and the second is $\left[2x-\frac{x^{3}}{6}\right]_{0}^{2}=4-\frac{4}{3}=\frac{8}{3}$. Hence the integral is $\frac{16}{3}$.
