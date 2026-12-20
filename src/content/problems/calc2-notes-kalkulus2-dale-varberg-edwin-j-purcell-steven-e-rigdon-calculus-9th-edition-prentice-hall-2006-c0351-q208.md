---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q208
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q208.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

8. $y' + \dfrac{2y}{x + 1} = (x + 1)^{3}$

## Hint

$\int \frac{2}{x+1}\,dx = 2\ln|x+1|$, so the integrating factor is $(x+1)^{2}$.

## Solution

On an interval with $x \ne -1$, the integrating factor is

$$e^{\int \frac{2}{x+1}dx} = e^{2\ln|x+1|} = (x+1)^{2}.$$

Multiplying both sides,

$$(x+1)^{2}y' + 2(x+1)y = (x+1)^{5},$$

that is,

$$\frac{d}{dx}\left((x+1)^{2}y\right) = (x+1)^{5}.$$

Integrating,

$$(x+1)^{2}y = \frac{(x+1)^{6}}{6} + C,$$

so

$$y = \frac{(x+1)^{4}}{6} + \frac{C}{(x+1)^{2}}.$$

Check: $y' = \frac{2(x+1)^{3}}{3} - \frac{2C}{(x+1)^{3}}$ and $\frac{2y}{x+1} = \frac{(x+1)^{3}}{3} + \frac{2C}{(x+1)^{3}}$, whose sum is $(x+1)^{3}$.
