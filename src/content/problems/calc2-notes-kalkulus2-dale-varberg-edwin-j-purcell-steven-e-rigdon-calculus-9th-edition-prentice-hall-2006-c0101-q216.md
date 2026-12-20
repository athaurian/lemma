---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q216
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q216.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$F(x) = \dfrac{x - 1}{x + 1}$

## Hint

Put the difference $\dfrac{x + h - 1}{x + h + 1} - \dfrac{x - 1}{x + 1}$ over the common denominator $(x + h + 1)(x + 1)$.

## Solution

$$F'(x) = \lim_{h \to 0} \frac{\dfrac{x + h - 1}{x + h + 1} - \dfrac{x - 1}{x + 1}}{h}.$$
The numerator, written over the common denominator, is
$$\frac{(x + h - 1)(x + 1) - (x - 1)(x + h + 1)}{(x + h + 1)(x + 1)}.$$
Expanding gives $(x^2 + xh + h - 1) - (x^2 + xh - h - 1) = 2h$, so
$$F'(x) = \lim_{h \to 0} \frac{2h}{h(x + h + 1)(x + 1)} = \frac{2}{(x + 1)^2}.$$
