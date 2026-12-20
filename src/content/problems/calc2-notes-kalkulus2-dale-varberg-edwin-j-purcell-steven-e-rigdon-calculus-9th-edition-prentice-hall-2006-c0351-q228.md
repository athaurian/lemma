---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q228
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 28
question_label: '28'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 368 / book p. 359)
has_diagram: false
---

## Problem

28. Multiply both sides of the equation $\dfrac{dy}{dx} + P(x)y = Q(x)$ by the factor $e^{\int P(x)dx + C}$.

(a) Show that $e^{\int P(x)dx + C}$ is an integrating factor for every value of $C$.

(b) Solve the resulting equation for $y$, and show that it agrees with the general solution given before Example 1.

## Hint

Write $F(x) = \int P(x)dx$. The factor is $e^{C}e^{F(x)}$, and $e^{C}$ is a nonzero constant that does not change exactness.

## Solution

Let $F(x) = \int P(x)dx$, so the multiplier is $e^{F(x)+C} = e^{C}e^{F(x)}$.

**(a)** Multiplying both sides of $y' + P(x)y = Q(x)$,

$$e^{C}\left(e^{F}y' + P(x)e^{F}y\right) = e^{C}Q(x)e^{F}.$$

Because $\frac{d}{dx}e^{F} = P(x)e^{F}$, the left side is

$$e^{C}\frac{d}{dx}\left(ye^{F}\right).$$

Since $e^{C} \ne 0$, the equation is exact for every value of $C$, so $e^{\int P(x)dx + C}$ is an integrating factor for every $C$.

**(b)** Dividing by the nonzero constant $e^{C}$,

$$\frac{d}{dx}\left(ye^{F}\right) = Q(x)e^{F},$$

so

$$ye^{F} = \int Q(x)e^{F}dx + K$$

and

$$y = e^{-F}\left(\int Q(x)e^{F}dx + K\right) = e^{-\int P(x)dx}\left(\int Q(x)e^{\int P(x)dx}dx + K\right).$$

This is exactly the general solution given before Example 1. The extra constant $C$ in the exponent only multiplies the whole equation by $e^{C} \ne 0$, and the arbitrary constant $K$ absorbs it.
