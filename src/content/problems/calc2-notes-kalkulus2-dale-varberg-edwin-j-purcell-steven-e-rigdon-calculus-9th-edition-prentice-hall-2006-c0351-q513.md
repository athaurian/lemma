---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q513
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 59
question_label: '59'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q513.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

59. $\int_0^1 e^{2x}\cos(e^{2x})\, dx$

## Hint

Substitute $u = e^{2x}$ and change the limits of integration accordingly.

## Solution

Let $u = e^{2x}$, so $du = 2e^{2x}dx$ and $e^{2x}dx = \frac{1}{2}du$. When $x = 0$, $u = 1$, and when $x = 1$, $u = e^2$. Hence
$$\int_0^1 e^{2x}\cos(e^{2x})\, dx = \frac{1}{2}\int_1^{e^2} \cos u\, du = \frac{1}{2}\Big[\sin u\Big]_1^{e^2} = \frac{1}{2}\left(\sin e^2 - \sin 1\right).$$
