---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q204
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q204.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use the definition
$$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$$
to find the indicated derivative.

$f'(4)$ if $f(s) = \dfrac{1}{s - 1}$

## Hint

Combine $\dfrac{1}{3 + h} - \dfrac{1}{3}$ over the common denominator $3(3 + h)$, then divide by $h$.

## Solution

Here $f(4) = \dfrac{1}{4 - 1} = \dfrac{1}{3}$, so
$$f'(4) = \lim_{h \to 0} \frac{\dfrac{1}{(4 + h) - 1} - \dfrac{1}{3}}{h} = \lim_{h \to 0} \frac{\dfrac{1}{3 + h} - \dfrac{1}{3}}{h}.$$
Writing the numerator as one fraction gives
$$\frac{1}{3 + h} - \frac{1}{3} = \frac{3 - (3 + h)}{3(3 + h)} = \frac{-h}{3(3 + h)}.$$
Therefore
$$f'(4) = \lim_{h \to 0} \frac{-h}{3(3 + h)h} = \lim_{h \to 0} \frac{-1}{3(3 + h)} = -\frac{1}{9}.$$
