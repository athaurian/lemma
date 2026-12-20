---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q215
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q215.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$F(x) = \dfrac{6}{x^2 + 1}$

## Hint

Combine the two fractions over $((x + h)^2 + 1)(x^2 + 1)$, then note the numerator contains $h$.

## Solution

$$F'(x) = \lim_{h \to 0} \frac{\dfrac{6}{(x + h)^2 + 1} - \dfrac{6}{x^2 + 1}}{h} = \lim_{h \to 0} \frac{6((x^2 + 1) - ((x + h)^2 + 1))}{h((x + h)^2 + 1)(x^2 + 1)}.$$
The numerator is $6(x^2 - (x^2 + 2xh + h^2)) = -6h(2x + h)$, so
$$F'(x) = \lim_{h \to 0} \frac{-6(2x + h)}{((x + h)^2 + 1)(x^2 + 1)} = \frac{-12x}{(x^2 + 1)^2}.$$
