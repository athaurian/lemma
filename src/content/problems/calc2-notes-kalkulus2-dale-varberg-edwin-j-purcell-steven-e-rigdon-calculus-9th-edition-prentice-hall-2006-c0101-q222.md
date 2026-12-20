---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q222
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q222.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$H(x) = \sqrt{x^2 + 4}$

## Hint

Rationalize the numerator using the conjugate $\sqrt{(x + h)^2 + 4} + \sqrt{x^2 + 4}$.

## Solution

$$H'(x) = \lim_{h \to 0} \frac{\sqrt{(x + h)^2 + 4} - \sqrt{x^2 + 4}}{h}.$$
Multiplying by the conjugate,
$$H'(x) = \lim_{h \to 0} \frac{(x + h)^2 + 4 - (x^2 + 4)}{h(\sqrt{(x + h)^2 + 4} + \sqrt{x^2 + 4})} = \lim_{h \to 0} \frac{2xh + h^2}{h(\sqrt{(x + h)^2 + 4} + \sqrt{x^2 + 4})}.$$
Cancelling $h$,
$$H'(x) = \lim_{h \to 0} \frac{2x + h}{\sqrt{(x + h)^2 + 4} + \sqrt{x^2 + 4}} = \frac{2x}{2\sqrt{x^2 + 4}} = \frac{x}{\sqrt{x^2 + 4}}.$$
