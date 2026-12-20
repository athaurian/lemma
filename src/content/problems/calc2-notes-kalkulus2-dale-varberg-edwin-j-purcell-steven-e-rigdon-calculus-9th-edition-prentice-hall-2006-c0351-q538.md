---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q538
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 84
question_label: '84'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

84. Show that
$$\int \frac{dx}{x\sqrt{x^2-a^2}} = \frac{1}{a}\sec^{-1}\left|\frac{x}{a}\right| + C, \qquad a > 0.$$

## Hint

Differentiate the right side separately for $x > a$ and $x < -a$, using $\frac{d}{du}\sec^{-1}u = \frac{1}{|u|\sqrt{u^2-1}}$.

## Solution

Let $F(x) = \frac{1}{a}\sec^{-1}\left|\frac{x}{a}\right|$ and differentiate it. The domain is $|x| > a > 0$.

For $x > a$: $\left|\frac{x}{a}\right| = \frac{x}{a}$ and
$$F'(x) = \frac{1}{a}\cdot\frac{1/a}{\frac{x}{a}\sqrt{\frac{x^2}{a^2}-1}} = \frac{1}{a^2}\cdot\frac{a}{x}\cdot\frac{a}{\sqrt{x^2-a^2}} = \frac{1}{x\sqrt{x^2-a^2}}.$$

For $x < -a$: $\left|\frac{x}{a}\right| = -\frac{x}{a}$, so with $u = -\frac{x}{a} > 0$ and $\frac{du}{dx} = -\frac{1}{a}$,
$$F'(x) = \frac{1}{a}\cdot\frac{-1/a}{u\sqrt{u^2-1}} = \frac{1}{a}\cdot\frac{-1/a}{\left(-\frac{x}{a}\right)\frac{\sqrt{x^2-a^2}}{a}} = \frac{1}{a}\cdot\frac{a}{x\sqrt{x^2-a^2}} = \frac{1}{x\sqrt{x^2-a^2}}.$$
(The denominator $x\sqrt{x^2-a^2}$ is negative when $x < 0$, matching the sign of the integrand.) In both cases the derivative is the integrand, so
$$\int \frac{dx}{x\sqrt{x^2-a^2}} = \frac{1}{a}\sec^{-1}\left|\frac{x}{a}\right| + C.$$
