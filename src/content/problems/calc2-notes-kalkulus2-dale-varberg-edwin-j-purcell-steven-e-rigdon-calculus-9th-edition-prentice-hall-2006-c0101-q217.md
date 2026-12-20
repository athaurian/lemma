---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q217
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q217.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$G(x) = \dfrac{2x - 1}{x - 4}$

## Hint

Expand $(2(x + h) - 1)(x - 4) - (2x - 1)(x + h - 4)$ and watch all terms but $-7h$ cancel.

## Solution

$$G'(x) = \lim_{h \to 0} \frac{\dfrac{2(x + h) - 1}{x + h - 4} - \dfrac{2x - 1}{x - 4}}{h}.$$
The numerator over the common denominator $(x + h - 4)(x - 4)$ is
$$(2(x + h) - 1)(x - 4) - (2x - 1)(x + h - 4) = -7h,$$
as all other terms cancel in pairs. Hence
$$G'(x) = \lim_{h \to 0} \frac{-7h}{h(x + h - 4)(x - 4)} = \frac{-7}{(x - 4)^2}.$$
