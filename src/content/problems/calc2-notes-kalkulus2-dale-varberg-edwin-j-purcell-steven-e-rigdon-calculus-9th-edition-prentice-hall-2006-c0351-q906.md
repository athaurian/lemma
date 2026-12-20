---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q906
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Review and Preview Problems (Chapter 7)'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch7-preview
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q906.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 391 / book p. 382)
has_diagram: false
---
## Problem

Evaluate the integrals in Problems 1-8.

$$\int \sin^{2} x \cos x \, dx$$

## Hint

Substitute $u = \sin x$, because $\cos x\,dx = du$.

## Solution

Let $u = \sin x$, so $du = \cos x\,dx$. Then

$$\int \sin^{2} x \cos x\,dx = \int u^{2}\,du = \frac{u^{3}}{3} + C = \frac{\sin^{3} x}{3} + C.$$
