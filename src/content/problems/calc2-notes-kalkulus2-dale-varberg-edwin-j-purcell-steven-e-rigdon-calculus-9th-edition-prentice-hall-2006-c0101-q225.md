---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q225
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q225.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{t \to x} [f(t) - f(x)]/[t - x]$ to find $f'(x)$ (see Example 5).

$f(x) = \dfrac{x}{x - 5}$

## Hint

The numerator $t(x - 5) - x(t - 5)$ simplifies to $-5(t - x)$.

## Solution

$$f'(x) = \lim_{t \to x} \frac{\dfrac{t}{t - 5} - \dfrac{x}{x - 5}}{t - x} = \lim_{t \to x} \frac{t(x - 5) - x(t - 5)}{(t - x)(t - 5)(x - 5)}.$$
The numerator is $tx - 5t - xt + 5x = -5(t - x)$, so
$$f'(x) = \lim_{t \to x} \frac{-5(t - x)}{(t - x)(t - 5)(x - 5)} = \lim_{t \to x} \frac{-5}{(t - 5)(x - 5)} = -\frac{5}{(x - 5)^2}.$$
