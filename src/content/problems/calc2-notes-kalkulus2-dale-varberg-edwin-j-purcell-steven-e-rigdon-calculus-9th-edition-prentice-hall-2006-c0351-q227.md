---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q227
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 27
question_label: '27'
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

27. For the differential equation $\dfrac{dy}{dx} - \dfrac{y}{x} = x^{2}$, $x > 0$, the integrating factor is $e^{\int(-1/x)dx}$. The general antiderivative $\int\left(-\dfrac{1}{x}\right)dx$ is equal to $-\ln x + C$.

(a) Multiply both sides of the differential equation by $\exp\left(\int\left(-\dfrac{1}{x}\right)dx\right) = \exp(-\ln x + C)$, and show that $\exp(-\ln x + C)$ is an integrating factor for every value of $C$.

(b) Solve the resulting equation for $y$, and show that the solution agrees with the solution obtained when we assumed that $C = 0$ in the integrating factor.

## Hint

Use $\exp(-\ln x + C) = e^{C}/x$ and check that the left side becomes $\frac{d}{dx}\left(\frac{y}{x}\right)$ up to the constant factor $e^{C}$.

## Solution

**(a)** For $x > 0$,

$$\exp(-\ln x + C) = e^{C}e^{-\ln x} = \frac{e^{C}}{x}.$$

Multiplying both sides of $y' - \frac{y}{x} = x^{2}$ by this factor,

$$\frac{e^{C}}{x}y' - \frac{e^{C}}{x^{2}}y = e^{C}x.$$

Since

$$\frac{d}{dx}\left(\frac{y}{x}\right) = \frac{y'}{x} - \frac{y}{x^{2}},$$

the left side is $e^{C}\frac{d}{dx}\left(\frac{y}{x}\right)$, so the equation becomes

$$\frac{d}{dx}\left(\frac{y}{x}\right) = x.$$

The factor $e^{C}$ is a nonzero constant, and the equation is exact for every value of $C$, so $e^{-\ln x + C}$ is an integrating factor for every $C$.

**(b)** Integrating,

$$\frac{y}{x} = \frac{x^{2}}{2} + K,$$

so

$$y = \frac{x^{3}}{2} + Kx.$$

When $C = 0$ the integrating factor is $1/x$ and the multiplied equation is $\frac{d}{dx}\left(\frac{y}{x}\right) = x$, the same equation as above. Thus both choices give the same general solution $y = \frac{x^{3}}{2} + Kx$, with the arbitrary constant $K$ absorbing any difference.
