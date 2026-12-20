---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1218
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1218.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

18. $\int_1^5 \sqrt{2x}\ln x^3\,dx$

## Hint

Simplify $\sqrt{2x}\ln x^3 = 3\sqrt{2}\,x^{1/2}\ln x$.

## Solution

Since $\sqrt{2x}\ln x^3 = 3\sqrt{2}\,x^{1/2}\ln x$ and $\int x^{1/2}\ln x\,dx = \frac{2}{3}x^{3/2}\ln x - \frac{4}{9}x^{3/2}$:
$$\int_1^5 \sqrt{2x}\ln x^3\,dx = 3\sqrt{2}\left[\frac{2}{3}x^{3/2}\ln x - \frac{4}{9}x^{3/2}\right]_1^5 = 10\sqrt{10}\ln 5 - \frac{20\sqrt{10}}{3} + \frac{4\sqrt{2}}{3}.$$
