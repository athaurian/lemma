---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q210
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q210.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

10. $\dfrac{dy}{dx} + 2y = x$ Hint: $\int xe^{2x}\,dx = \dfrac{x}{2}e^{2x} - \dfrac{1}{4}e^{2x} + C$

## Hint

Multiply by $e^{2x}$ and use the printed antiderivative for $\int xe^{2x}dx$.

## Solution

The integrating factor is $e^{\int 2\,dx} = e^{2x}$. Multiplying both sides,

$$e^{2x}\frac{dy}{dx} + 2e^{2x}y = xe^{2x},$$

that is,

$$\frac{d}{dx}\left(ye^{2x}\right) = xe^{2x}.$$

Using the hint,

$$ye^{2x} = \frac{x}{2}e^{2x} - \frac{1}{4}e^{2x} + C,$$

so

$$y = \frac{x}{2} - \frac{1}{4} + Ce^{-2x}.$$

Check: $y' = \frac{1}{2} - 2Ce^{-2x}$ and $2y = x - \frac{1}{2} + 2Ce^{-2x}$, whose sum is $x$.
