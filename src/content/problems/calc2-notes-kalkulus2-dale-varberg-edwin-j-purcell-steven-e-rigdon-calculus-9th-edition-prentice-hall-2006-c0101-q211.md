---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q211
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q211.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$f(x) = x^3 + 2x^2 + 1$

## Hint

Expand $(x + h)^3$ and $2(x + h)^2$ separately, then cancel $x^3 + 2x^2 + 1$.

## Solution

$$f'(x) = \lim_{h \to 0} \frac{((x + h)^3 + 2(x + h)^2 + 1) - (x^3 + 2x^2 + 1)}{h}.$$
Using $(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$ and $2(x + h)^2 = 2x^2 + 4xh + 2h^2$, the numerator becomes
$$3x^2h + 3xh^2 + h^3 + 4xh + 2h^2 = h(3x^2 + 3xh + h^2 + 4x + 2h).$$
Therefore
$$f'(x) = \lim_{h \to 0}(3x^2 + 3xh + h^2 + 4x + 2h) = 3x^2 + 4x.$$
