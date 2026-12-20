---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q535
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 81
question_label: '81'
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

81. Show that
$$\int \frac{dx}{\sqrt{a^2-x^2}} = \sin^{-1}\frac{x}{a} + C, \qquad a > 0$$
by writing $a^2 - x^2 = a^2[1-(x/a)^2]$ and making the substitution $u = x/a$.

## Hint

Since $a > 0$, $\sqrt{a^2[1-(x/a)^2]} = a\sqrt{1-u^2}$ with $u = x/a$, and $dx = a\,du$.

## Solution

Write $a^2-x^2 = a^2\left[1-\left(\frac{x}{a}\right)^2\right]$. Since $a > 0$,
$$\sqrt{a^2-x^2} = a\sqrt{1-\left(\frac{x}{a}\right)^2}.$$
With $u = \frac{x}{a}$, $du = \frac{dx}{a}$, so $dx = a\,du$. Then
$$\int \frac{dx}{\sqrt{a^2-x^2}} = \int \frac{a\,du}{a\sqrt{1-u^2}} = \int \frac{du}{\sqrt{1-u^2}} = \sin^{-1}u + C = \sin^{-1}\left(\frac{x}{a}\right) + C.$$
