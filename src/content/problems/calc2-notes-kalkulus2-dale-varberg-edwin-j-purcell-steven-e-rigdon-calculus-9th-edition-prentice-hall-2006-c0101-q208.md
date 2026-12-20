---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q208
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q208.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$f(x) = x^2 + x + 1$

## Hint

Expand $(x + h)^2 + (x + h) + 1$ and cancel the terms that do not contain $h$.

## Solution

$$f'(x) = \lim_{h \to 0} \frac{((x + h)^2 + (x + h) + 1) - (x^2 + x + 1)}{h}.$$
The numerator is $(x^2 + 2xh + h^2 + x + h + 1) - (x^2 + x + 1) = 2xh + h^2 + h = h(2x + h + 1)$, so
$$f'(x) = \lim_{h \to 0}(2x + h + 1) = 2x + 1.$$
