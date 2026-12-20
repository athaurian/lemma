---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q518
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 64
question_label: '64'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q518.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

64. $\int_0^{\pi/2} \frac{\sin\theta}{1+\cos^2\theta}\, d\theta$

## Hint

Substitute $u = \cos\theta$ so that the integrand becomes $-\frac{du}{1+u^2}$.

## Solution

Let $u = \cos\theta$, $du = -\sin\theta\, d\theta$. When $\theta = 0$, $u = 1$, and when $\theta = \frac{\pi}{2}$, $u = 0$. Then
$$\int_0^{\pi/2} \frac{\sin\theta}{1+\cos^2\theta}\, d\theta = -\int_1^0 \frac{du}{1+u^2} = \int_0^1 \frac{du}{1+u^2} = \Big[\tan^{-1}u\Big]_0^1 = \frac{\pi}{4}.$$
