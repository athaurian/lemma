---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q539
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 85
question_label: '85'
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

85. Show, by differentiating the right side, that
$$\int \sqrt{a^2-x^2}\, dx = \frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a} + C, \qquad a > 0.$$

## Hint

Apply the product rule to $\frac{x}{2}\sqrt{a^2-x^2}$ and the chain rule to $\frac{a^2}{2}\sin^{-1}\frac{x}{a}$, then combine over the common denominator $\sqrt{a^2-x^2}$.

## Solution

Differentiate the right side:
$$\frac{d}{dx}\left[\frac{x}{2}\sqrt{a^2-x^2}\right] = \frac{1}{2}\sqrt{a^2-x^2} + \frac{x}{2}\cdot\frac{-x}{\sqrt{a^2-x^2}} = \frac{a^2-2x^2}{2\sqrt{a^2-x^2}},$$
and, since $a > 0$,
$$\frac{d}{dx}\left[\frac{a^2}{2}\sin^{-1}\frac{x}{a}\right] = \frac{a^2}{2}\cdot\frac{1/a}{\sqrt{1-\frac{x^2}{a^2}}} = \frac{a^2}{2\sqrt{a^2-x^2}}.$$
Adding,
$$\frac{a^2-2x^2}{2\sqrt{a^2-x^2}} + \frac{a^2}{2\sqrt{a^2-x^2}} = \frac{2a^2-2x^2}{2\sqrt{a^2-x^2}} = \sqrt{a^2-x^2},$$
which is the integrand. Hence the stated antiderivative is correct.
