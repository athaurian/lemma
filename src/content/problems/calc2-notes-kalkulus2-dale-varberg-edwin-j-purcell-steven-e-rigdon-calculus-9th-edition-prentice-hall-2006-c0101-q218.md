---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q218
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q218.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$G(x) = \dfrac{2x}{x^2 - x}$

## Hint

First reduce the fraction by cancelling $x$, which is allowed for $x \neq 0$, then differentiate $\dfrac{2}{x - 1}$.

## Solution

For $x \neq 0$, $\dfrac{2x}{x^2 - x} = \dfrac{2x}{x(x - 1)} = \dfrac{2}{x - 1}$. Then
$$G'(x) = \lim_{h \to 0} \frac{\dfrac{2}{x + h - 1} - \dfrac{2}{x - 1}}{h} = \lim_{h \to 0} \frac{2((x - 1) - (x + h - 1))}{h(x + h - 1)(x - 1)}.$$
The numerator is $2(-h) = -2h$, so
$$G'(x) = \lim_{h \to 0} \frac{-2}{(x + h - 1)(x - 1)} = -\frac{2}{(x - 1)^2},$$
for $x \neq 0$ and $x \neq 1$.
