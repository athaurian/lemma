---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q202
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q202.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use the definition
$$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$$
to find the indicated derivative.

$f'(2)$ if $f(t) = (2t)^2$

## Hint

First simplify $f(t) = (2t)^2 = 4t^2$, then evaluate the difference quotient at $c = 2$.

## Solution

Since $f(t) = (2t)^2 = 4t^2$,
$$f'(2) = \lim_{h \to 0} \frac{f(2 + h) - f(2)}{h} = \lim_{h \to 0} \frac{4(2 + h)^2 - 16}{h}.$$
Expanding $4(2 + h)^2 = 16 + 16h + 4h^2$ gives
$$f'(2) = \lim_{h \to 0} \frac{16h + 4h^2}{h} = \lim_{h \to 0}(16 + 4h) = 16.$$
