---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q203
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q203.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use the definition
$$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$$
to find the indicated derivative.

$f'(3)$ if $f(t) = t^2 - t$

## Hint

Form $(f(3 + h) - f(3))/h$ with $f(t) = t^2 - t$ and simplify the numerator.

## Solution

With $f(t) = t^2 - t$ and $c = 3$, $f(3) = 9 - 3 = 6$, and
$$f'(3) = \lim_{h \to 0} \frac{(3 + h)^2 - (3 + h) - 6}{h}.$$
Since $(3 + h)^2 = 9 + 6h + h^2$, the numerator is $(9 + 6h + h^2) - 3 - h - 6 = 5h + h^2$. Hence
$$f'(3) = \lim_{h \to 0} \frac{h(5 + h)}{h} = \lim_{h \to 0}(5 + h) = 5.$$
