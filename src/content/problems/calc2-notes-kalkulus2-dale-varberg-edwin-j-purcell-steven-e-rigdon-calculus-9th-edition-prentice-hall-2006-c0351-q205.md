---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q205
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q205.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

5. $\dfrac{dy}{dx} - \dfrac{y}{x} = xe^{x}$

## Hint

On an interval with $x \ne 0$ the integrating factor is $1/x$, since $\int(-1/x)\,dx = -\ln|x|$.

## Solution

For $x \ne 0$, multiply by the integrating factor $e^{-\ln|x|} = 1/x$:

$$\frac{1}{x}\frac{dy}{dx} - \frac{y}{x^{2}} = e^{x},$$

that is,

$$\frac{d}{dx}\left(\frac{y}{x}\right) = e^{x}.$$

Integrating,

$$\frac{y}{x} = e^{x} + C,$$

so

$$y = xe^{x} + Cx.$$

Check: $y' = e^{x} + xe^{x} + C$ and $y/x = e^{x} + C$, so $y' - y/x = xe^{x}$.
