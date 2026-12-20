---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q255
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q255.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

First find and simplify
$$\frac{\Delta y}{\Delta x} = \frac{f(x + \Delta x) - f(x)}{\Delta x}.$$
Then find $dy/dx$ by taking the limit of your answer as $\Delta x \to 0$.

$y = \dfrac{x - 1}{x + 1}$

## Hint

The numerator $(x + \Delta x - 1)(x + 1) - (x - 1)(x + \Delta x + 1)$ simplifies to $2\Delta x$.

## Solution

$$\frac{\Delta y}{\Delta x} = \frac{\dfrac{x + \Delta x - 1}{x + \Delta x + 1} - \dfrac{x - 1}{x + 1}}{\Delta x}.$$
The numerator over the common denominator $(x + \Delta x + 1)(x + 1)$ is
$$(x + \Delta x - 1)(x + 1) - (x - 1)(x + \Delta x + 1) = 2\Delta x,$$
so
$$\frac{\Delta y}{\Delta x} = \frac{2\Delta x}{\Delta x\,(x + \Delta x + 1)(x + 1)} = \frac{2}{(x + \Delta x + 1)(x + 1)}.$$
Therefore
$$\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{2}{(x + \Delta x + 1)(x + 1)} = \frac{2}{(x + 1)^2}.$$
