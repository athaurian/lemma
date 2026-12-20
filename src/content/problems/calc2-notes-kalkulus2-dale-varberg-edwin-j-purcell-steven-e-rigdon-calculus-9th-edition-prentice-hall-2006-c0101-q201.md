---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q201
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q201.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use the definition
$$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$$
to find the indicated derivative.

$f'(1)$ if $f(x) = x^2$

## Hint

Substitute $c = 1$ and $f(x) = x^2$, expand $(1 + h)^2$, then let $h \to 0$.

## Solution

With $f(x) = x^2$ and $c = 1$,
$$f'(1) = \lim_{h \to 0} \frac{f(1 + h) - f(1)}{h} = \lim_{h \to 0} \frac{(1 + h)^2 - 1}{h}.$$
The numerator expands to $1 + 2h + h^2 - 1 = 2h + h^2 = h(2 + h)$, so
$$f'(1) = \lim_{h \to 0} \frac{h(2 + h)}{h} = \lim_{h \to 0}(2 + h) = 2.$$
