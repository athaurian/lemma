---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q256
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q256.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

First find and simplify
$$\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}.$$
Then find $dy/dx$ by taking the limit of your answer as $\Delta x \to 0$.

$y = \dfrac{x^2 - 1}{x}$

## Hint

Split the fraction as $x - \dfrac{1}{x}$ before forming the difference quotient.

## Solution

Write $y = \dfrac{x^2 - 1}{x} = x - \dfrac{1}{x}$. Then
$$\frac{\Delta y}{\Delta x} = \frac{\left((x + \Delta x) - \dfrac{1}{x + \Delta x}\right) - \left(x - \dfrac{1}{x}\right)}{\Delta x} = \frac{\Delta x - \left(\dfrac{1}{x + \Delta x} - \dfrac{1}{x}\right)}{\Delta x}.$$
Since $\dfrac{1}{x + \Delta x} - \dfrac{1}{x} = \dfrac{x - (x + \Delta x)}{x(x + \Delta x)} = \dfrac{-\Delta x}{x(x + \Delta x)}$, the numerator is $\Delta x + \dfrac{\Delta x}{x(x + \Delta x)}$, so after dividing by $\Delta x$,
$$\frac{\Delta y}{\Delta x} = 1 + \frac{1}{x(x + \Delta x)}.$$
Taking the limit as $\Delta x \to 0$,
$$\frac{dy}{dx} = \lim_{\Delta x \to 0}\left(1 + \frac{1}{x(x + \Delta x)}\right) = 1 + \frac{1}{x^2} = \frac{x^2 + 1}{x^2}.$$
