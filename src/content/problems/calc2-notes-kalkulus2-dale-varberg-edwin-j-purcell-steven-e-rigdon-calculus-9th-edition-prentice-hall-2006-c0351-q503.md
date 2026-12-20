---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q503
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q503.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---
## Problem

49. $y = \sec^{-1}(x^3)$

## Hint

Use $\frac{d}{dx}\sec^{-1}u = \frac{1}{|u|\sqrt{u^2-1}}\cdot\frac{du}{dx}$ with $u = x^3$.

## Solution

Let $u = x^3$, so $\frac{du}{dx} = 3x^2$. Since $\frac{d}{du}\sec^{-1}u = \frac{1}{|u|\sqrt{u^2-1}}$,
$$\frac{dy}{dx} = \frac{3x^2}{|x^3|\sqrt{x^6-1}} = \frac{3x^2}{|x|^3\sqrt{x^6-1}} = \frac{3}{|x|\sqrt{x^6-1}}.$$
For $x > 0$ this is simply $\frac{3}{x\sqrt{x^6-1}}$.
