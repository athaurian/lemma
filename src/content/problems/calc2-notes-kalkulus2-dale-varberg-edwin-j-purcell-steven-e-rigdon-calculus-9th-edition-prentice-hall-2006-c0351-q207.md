---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q207
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q207.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

7. $\dfrac{dy}{dx} + \dfrac{y}{x} = \dfrac{1}{x}$

## Hint

The integrating factor for $y' + y/x = 1/x$ is $x$, which turns the left side into $(xy)'$.

## Solution

For $x \ne 0$, multiply by the integrating factor $x$:

$$x\frac{dy}{dx} + y = 1,$$

that is,

$$\frac{d}{dx}(xy) = 1.$$

Integrating,

$$xy = x + C,$$

so

$$y = 1 + \frac{C}{x}.$$

Check: $y' = -C/x^{2}$ and $y/x = 1/x + C/x^{2}$, so $y' + y/x = 1/x$.
