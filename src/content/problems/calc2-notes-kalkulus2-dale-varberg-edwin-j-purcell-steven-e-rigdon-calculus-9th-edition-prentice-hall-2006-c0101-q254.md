---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q254
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q254.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

First find and simplify
$$\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}.$$
Then find $dy/dx$ by taking the limit of your answer as $\Delta x \to 0$.

$y = 1 + \dfrac{1}{x}$

## Hint

The constant $1$ cancels in the difference, leaving the difference quotient of $\dfrac{1}{x}$.

## Solution

$$\frac{\Delta y}{\Delta x} = \frac{\left(1 + \dfrac{1}{x + \Delta x}\right) - \left(1 + \dfrac{1}{x}\right)}{\Delta x} = \frac{\dfrac{x - (x + \Delta x)}{x(x + \Delta x)}}{\Delta x} = \frac{-\Delta x}{\Delta x\,x(x + \Delta x)}.$$
Cancelling $\Delta x$,
$$\frac{\Delta y}{\Delta x} = \frac{-1}{x(x + \Delta x)},$$
so
$$\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{-1}{x(x + \Delta x)} = -\frac{1}{x^2}.$$
