---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q226
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q226.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{t \to x} [f(t) - f(x)]/[t - x]$ to find $f'(x)$ (see Example 5).

$f(x) = \dfrac{x + 3}{x}$

## Hint

The numerator $x(t + 3) - t(x + 3)$ simplifies to $-3(t - x)$.

## Solution

$$f'(x) = \lim_{t \to x} \frac{\dfrac{t + 3}{t} - \dfrac{x + 3}{x}}{t - x} = \lim_{t \to x} \frac{x(t + 3) - t(x + 3)}{tx(t - x)}.$$
The numerator is $xt + 3x - tx - 3t = -3(t - x)$, so
$$f'(x) = \lim_{t \to x} \frac{-3(t - x)}{tx(t - x)} = \lim_{t \to x} \frac{-3}{tx} = -\frac{3}{x^2}.$$
