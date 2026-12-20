---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q224
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q224.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{t \to x} [f(t) - f(x)]/[t - x]$ to find $f'(x)$ (see Example 5).

$f(x) = x^3 + 5x$

## Hint

Use $t^3 - x^3 = (t - x)(t^2 + tx + x^2)$ and factor $5(t - x)$.

## Solution

$$f'(x) = \lim_{t \to x} \frac{(t^3 + 5t) - (x^3 + 5x)}{t - x} = \lim_{t \to x} \frac{(t - x)(t^2 + tx + x^2) + 5(t - x)}{t - x}.$$
Cancelling $t - x$,
$$f'(x) = \lim_{t \to x}(t^2 + tx + x^2 + 5) = 3x^2 + 5.$$
