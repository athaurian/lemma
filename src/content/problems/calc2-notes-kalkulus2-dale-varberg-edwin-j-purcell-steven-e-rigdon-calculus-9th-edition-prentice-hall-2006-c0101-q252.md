---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q252
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q252.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

First find and simplify
$$\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}.$$
Then find $dy/dx$ by taking the limit of your answer as $\Delta x \to 0$.

$y = x^3 - 3x^2$

## Hint

Expand $(x + \Delta x)^3$ and $-3(x + \Delta x)^2$, then divide each term by $\Delta x$.

## Solution

$$\frac{\Delta y}{\Delta x} = \frac{((x + \Delta x)^3 - 3(x + \Delta x)^2) - (x^3 - 3x^2)}{\Delta x}.$$
Using $(x + \Delta x)^3 = x^3 + 3x^2\Delta x + 3x(\Delta x)^2 + (\Delta x)^3$ and $(x + \Delta x)^2 = x^2 + 2x\Delta x + (\Delta x)^2$, the numerator is
$$3x^2\Delta x + 3x(\Delta x)^2 + (\Delta x)^3 - 6x\Delta x - 3(\Delta x)^2.$$
Dividing by $\Delta x$,
$$\frac{\Delta y}{\Delta x} = 3x^2 + 3x\Delta x + (\Delta x)^2 - 6x - 3\Delta x,$$
so
$$\frac{dy}{dx} = \lim_{\Delta x \to 0}\left(3x^2 + 3x\Delta x + (\Delta x)^2 - 6x - 3\Delta x\right) = 3x^2 - 6x.$$
