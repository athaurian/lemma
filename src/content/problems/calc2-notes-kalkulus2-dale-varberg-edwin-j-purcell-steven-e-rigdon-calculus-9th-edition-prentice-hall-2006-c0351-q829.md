---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q829
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q829.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

In Problems 25-34, find the antiderivative of each function and verify your result by differentiation.

$$\frac{e^{x+2}}{e^{x+3}+1}$$

## Hint

Write $e^{x+2} = e^{-1}e^{x+3}$ and substitute $u = e^{x+3}+1$.

## Solution

Write the integrand as $e^{-1}\cdot\frac{e^{x+3}}{e^{x+3}+1}$. With $u = e^{x+3}+1$, $du = e^{x+3}dx$:
$$\int\frac{e^{x+2}}{e^{x+3}+1}\,dx = e^{-1}\int\frac{du}{u} = \frac{1}{e}\ln\left(e^{x+3}+1\right) + C.$$
Check: $\frac{d}{dx}\left[\frac{1}{e}\ln(e^{x+3}+1)\right] = \frac{1}{e}\cdot\frac{e^{x+3}}{e^{x+3}+1} = \frac{e^{x+2}}{e^{x+3}+1}$.
