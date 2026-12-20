---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q211
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q211.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

11. $\dfrac{dy}{dx} - \dfrac{y}{x} = 3x^{3}$; $y = 3$ when $x = 1$.

## Hint

The integrating factor is $1/x$ on $x > 0$. Apply the initial condition after finding the general solution.

## Solution

For $x > 0$, multiply by $1/x$:

$$\frac{1}{x}y' - \frac{y}{x^{2}} = 3x^{2},$$

that is,

$$\frac{d}{dx}\left(\frac{y}{x}\right) = 3x^{2}.$$

Integrating,

$$\frac{y}{x} = x^{3} + C,$$

so $y = x^{4} + Cx$. The initial condition $y(1) = 3$ gives $1 + C = 3$, so $C = 2$ and

$$y = x^{4} + 2x.$$

Check: $y(1) = 3$ and $y' - y/x = (4x^{3} + 2) - (x^{3} + 2) = 3x^{3}$.
