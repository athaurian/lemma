---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q352"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 352
question_label: "13.3 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q352.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

7. $\displaystyle\int_{1/2}^{1}\int_{0}^{2x}\cos(\pi x^{2})\,dy\,dx$

## Hint

The inner integral gives $2x\cos(\pi x^{2})$, ready for the substitution $u=\pi x^{2}$.

## Solution

$$\int_{1/2}^{1}\int_{0}^{2x}\cos(\pi x^{2})\,dy\,dx=\int_{1/2}^{1}2x\cos(\pi x^{2})\,dx=\left[\frac{\sin(\pi x^{2})}{\pi}\right]_{1/2}^{1}=\frac{0-\frac{\sqrt{2}}{2}}{\pi}=-\frac{\sqrt{2}}{2\pi}.$$
