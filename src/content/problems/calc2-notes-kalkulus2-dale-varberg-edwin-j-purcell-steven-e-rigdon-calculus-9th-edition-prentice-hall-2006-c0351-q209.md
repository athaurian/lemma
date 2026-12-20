---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q209
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q209.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

9. $y' + yf(x) = f(x)$

## Hint

The integrating factor is $e^{\int f(x)dx}$. Notice also that the constant function $y = 1$ is a particular solution.

## Solution

Let $F(x) = \int f(x)\,dx$ and multiply both sides of $y' + f(x)y = f(x)$ by $e^{F(x)}$:

$$e^{F}y' + f(x)e^{F}y = f(x)e^{F},$$

that is,

$$\frac{d}{dx}\left(y e^{F}\right) = f(x)e^{F}.$$

Since $\frac{d}{dx}e^{F} = f(x)e^{F}$, integrating gives

$$ye^{F} = e^{F} + C,$$

so

$$y = 1 + Ce^{-F(x)} = 1 + Ce^{-\int f(x)dx}.$$

Check: $y' = -Cf(x)e^{-F}$ and $yf(x) = f(x) + Cf(x)e^{-F}$, so $y' + yf = f(x)$.
