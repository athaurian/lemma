---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q334
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q334.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Find the dimensions of the rectangle of greatest area that can be inscribed in the ellipse $x^{2}/a^{2} + y^{2}/b^{2} = 1$.

## Hint

By symmetry the vertices are $(\pm x, \pm y)$ with $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$, and the area is $4xy$.

## Solution

By symmetry the rectangle has sides $2x$ and $2y$, where $(x, y)$ lies on the ellipse:

$$\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1, \qquad A = 4xy.$$

Write $x = a\cos\theta$, $y = b\sin\theta$. Then

$$A = 4ab\sin\theta\cos\theta = 2ab\sin 2\theta,$$

which is largest when $2\theta = \frac{\pi}{2}$, that is $x = \frac{a}{\sqrt{2}}$, $y = \frac{b}{\sqrt{2}}$. The dimensions are

$$\boxed{a\sqrt{2} \text{ by } b\sqrt{2}},$$

with maximum area $2ab$.
