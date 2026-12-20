---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q206
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q206.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

6. $y' - ay = f(x)$

## Hint

First-order linear with constant coefficient $-a$, so the integrating factor is $e^{-ax}$. Keep $f$ arbitrary and integrate $f(x)e^{-ax}$.

## Solution

Multiply by the integrating factor $e^{-ax}$:

$$e^{-ax}y' - ae^{-ax}y = f(x)e^{-ax},$$

that is,

$$\frac{d}{dx}\left(ye^{-ax}\right) = f(x)e^{-ax}.$$

An antiderivative of the right side is $\int f(x)e^{-ax}\,dx$, so

$$ye^{-ax} = \int f(x)e^{-ax}\,dx + C,$$

and therefore

$$y = e^{ax}\left(\int f(x)e^{-ax}\,dx + C\right).$$

Check: differentiating, $y' = a e^{ax}\left(\int f e^{-ax}dx + C\right) + e^{ax} f(x)e^{-ax} = ay + f(x)$.
