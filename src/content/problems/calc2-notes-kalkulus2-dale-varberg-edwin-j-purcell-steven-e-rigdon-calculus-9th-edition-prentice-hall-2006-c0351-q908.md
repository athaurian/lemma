---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q908
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Review and Preview Problems (Chapter 7)'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch7-preview
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q908.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 391 / book p. 382)
has_diagram: false
---
## Problem

Evaluate the integrals in Problems 1-8.

$$\int \frac{x}{x^{2} + 1} \, dx$$

## Hint

The numerator is half the derivative of the denominator.

## Solution

Let $u = x^{2} + 1$, so $du = 2x\,dx$. Then

$$\int \frac{x}{x^{2}+1}\,dx = \frac{1}{2}\int \frac{1}{u}\,du = \frac{1}{2}\ln |u| + C = \frac{1}{2}\ln (x^{2}+1) + C,$$

using $x^{2}+1 > 0$.
