---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q540
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 86
question_label: '86'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

86. Use the result of Problem 85 to show that
$$\int_{-a}^{a} \sqrt{a^2-x^2}\, dx = \frac{\pi a^2}{2}.$$
Why is this result expected?

## Hint

Evaluate $\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}$ at $x = a$ and $x = -a$. For the last part, interpret $y = \sqrt{a^2-x^2}$ geometrically.

## Solution

By Problem 85, an antiderivative is
$$F(x) = \frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a}.$$
Then
$$F(a) = 0 + \frac{a^2}{2}\cdot\frac{\pi}{2} = \frac{\pi a^2}{4}, \qquad F(-a) = 0 + \frac{a^2}{2}\left(-\frac{\pi}{2}\right) = -\frac{\pi a^2}{4},$$
so
$$\int_{-a}^{a}\sqrt{a^2-x^2}\, dx = F(a)-F(-a) = \frac{\pi a^2}{4}-\left(-\frac{\pi a^2}{4}\right) = \frac{\pi a^2}{2}.$$

Why expected: $y = \sqrt{a^2-x^2}$ is the upper half of the circle $x^2+y^2 = a^2$ of radius $a$, so the integral is the area of the upper semicircle, $\frac{1}{2}\pi a^2$.
