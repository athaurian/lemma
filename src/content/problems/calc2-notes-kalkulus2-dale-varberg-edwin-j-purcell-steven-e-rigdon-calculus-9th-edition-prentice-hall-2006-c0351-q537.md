---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q537
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 83
question_label: '83'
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

83. Show that
$$\int \frac{dx}{a^2+x^2} = \frac{1}{a}\tan^{-1}\frac{x}{a} + C, \qquad a \neq 0.$$

## Hint

Substitute $x = au$ (so $dx = a\,du$) and factor $a^2$ out of the denominator.

## Solution

Let $x = au$, so $dx = a\,du$ and $a^2+x^2 = a^2(1+u^2)$. Then
$$\int \frac{dx}{a^2+x^2} = \int \frac{a\,du}{a^2(1+u^2)} = \frac{1}{a}\int \frac{du}{1+u^2} = \frac{1}{a}\tan^{-1}u + C = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C.$$
This also covers $a < 0$: differentiating gives
$$\frac{d}{dx}\left[\frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right)\right] = \frac{1}{a}\cdot\frac{1/a}{1+\frac{x^2}{a^2}} = \frac{1}{a^2+x^2}.$$
