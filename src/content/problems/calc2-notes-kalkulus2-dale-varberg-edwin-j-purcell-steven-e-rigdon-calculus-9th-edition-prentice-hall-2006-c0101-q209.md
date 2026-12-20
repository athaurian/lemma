---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q209
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q209.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$f(x) = ax^2 + bx + c$

## Hint

Keep $a$, $b$, $c$ as constants and expand $a(x + h)^2 + b(x + h) + c$.

## Solution

$$f'(x) = \lim_{h \to 0} \frac{(a(x + h)^2 + b(x + h) + c) - (ax^2 + bx + c)}{h}.$$
$a(x + h)^2 = ax^2 + 2axh + ah^2$ and $b(x + h) = bx + bh$, so the numerator is
$$2axh + ah^2 + bh = h(2ax + ah + b).$$
Hence
$$f'(x) = \lim_{h \to 0}(2ax + ah + b) = 2ax + b.$$
