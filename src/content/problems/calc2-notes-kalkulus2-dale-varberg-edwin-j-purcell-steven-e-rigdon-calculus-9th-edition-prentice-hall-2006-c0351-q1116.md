---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1116
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1116.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

16. $\int_0^{3/4} \frac{\sin\sqrt{1 - x}}{\sqrt{1 - x}}\,dx$

## Hint

Substitute $u = \sqrt{1 - x}$, so $dx = -2u\,du$.

## Solution

Let $u = \sqrt{1-x}$; then $x = 1 - u^2$ and $dx = -2u\,du$. When $x = 0$, $u = 1$; when $x = 3/4$, $u = 1/2$:
$$\int_0^{3/4}\frac{\sin\sqrt{1-x}}{\sqrt{1-x}}dx = -2\int_1^{1/2}\sin u\,du = 2\int_{1/2}^1 \sin u\,du = 2\left(\cos\frac{1}{2} - \cos 1\right) \approx 0.6746.$$
