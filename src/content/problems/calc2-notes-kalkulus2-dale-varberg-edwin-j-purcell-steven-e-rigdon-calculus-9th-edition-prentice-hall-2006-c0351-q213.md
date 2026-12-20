---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q213
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q213.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

13. $xy' + (1 + x)y = e^{-x}$; $y = 0$ when $x = 1$.

## Hint

Divide by $x$ first. The integrating factor is $xe^{x}$, because $\int\left(\frac{1}{x} + 1\right)dx = \ln|x| + x$.

## Solution

For $x > 0$, divide by $x$:

$$y' + \left(\frac{1}{x} + 1\right)y = \frac{e^{-x}}{x}.$$

The integrating factor is $e^{\ln x + x} = xe^{x}$. Multiplying both sides,

$$xe^{x}y' + (x + 1)e^{x}y = 1,$$

that is,

$$\frac{d}{dx}\left(xye^{x}\right) = 1.$$

Integrating,

$$xye^{x} = x + C,$$

so

$$y = e^{-x}\left(1 + \frac{C}{x}\right).$$

The initial condition $y(1) = 0$ gives $e^{-1}(1 + C) = 0$, so $C = -1$ and

$$y = e^{-x}\left(1 - \frac{1}{x}\right) = \frac{(x - 1)e^{-x}}{x}.$$

Check: $y(1) = 0$. With $y = e^{-x} - e^{-x}/x$ we get $y' = -e^{-x} + e^{-x}/x + e^{-x}/x^{2}$. Then $xy' = -xe^{-x} + e^{-x} + e^{-x}/x$ and $(1+x)y = e^{-x} + xe^{-x} - e^{-x}/x - e^{-x}$, whose sum is $e^{-x}$.
