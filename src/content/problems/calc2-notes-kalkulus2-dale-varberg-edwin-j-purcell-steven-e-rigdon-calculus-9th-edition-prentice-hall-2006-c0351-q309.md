---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q309
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q309.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 7-10, plot a slope field for each differential equation. Use the method of separation of variables (Section 3.9) or an integrating factor (Section 6.6) to find a particular solution of the differential equation that satisfies the given initial condition, and plot the particular solution.

9. $y' = x-y+2$; $y(0) = 4$

## Hint

The equation is linear: $y'+y = x+2$. Multiply by the integrating factor $e^x$.

## Solution

Rewrite as $y'+y = x+2$ and multiply by the integrating factor $e^x$:
$$\left(ye^x\right)' = (x+2)e^x.$$
Since $\frac{d}{dx}\left[(x+1)e^x\right] = (x+2)e^x$,
$$ye^x = (x+1)e^x + C, \qquad y = x+1+Ce^{-x}.$$
The initial condition $y(0) = 4$ gives $1 + C = 4$, so $C = 3$ and
$$y = x+1+3e^{-x}.$$
The slope field is flat along $y = x+2$ and has slope $1$ along $y = x+1$. The particular solution passes through $(0,4)$ and approaches the line $y = x+1$ from above.
