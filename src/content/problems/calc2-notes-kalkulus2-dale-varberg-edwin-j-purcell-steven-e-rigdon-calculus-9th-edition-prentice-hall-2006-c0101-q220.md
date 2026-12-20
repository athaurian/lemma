---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q220
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q220.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$g(x) = \dfrac{1}{\sqrt{3x}}$

## Hint

Combine the two reciprocal roots, then rationalize the numerator $\sqrt{3x} - \sqrt{3(x + h)}$.

## Solution

$$g'(x) = \lim_{h \to 0} \frac{\dfrac{1}{\sqrt{3(x + h)}} - \dfrac{1}{\sqrt{3x}}}{h} = \lim_{h \to 0} \frac{\sqrt{3x} - \sqrt{3(x + h)}}{h\sqrt{3(x + h)}\sqrt{3x}}.$$
Multiplying numerator and denominator by $\sqrt{3x} + \sqrt{3(x + h)}$ makes the numerator $3x - 3(x + h) = -3h$:
$$g'(x) = \lim_{h \to 0} \frac{-3h}{h\sqrt{3(x + h)}\sqrt{3x}(\sqrt{3x} + \sqrt{3(x + h)})} = \lim_{h \to 0} \frac{-3}{\sqrt{3(x + h)}\sqrt{3x}(\sqrt{3x} + \sqrt{3(x + h)})}.$$
Setting $h = 0$,
$$g'(x) = \frac{-3}{\sqrt{3x}\sqrt{3x}(2\sqrt{3x})} = \frac{-3}{3x \cdot 2\sqrt{3x}} = -\frac{1}{2x\sqrt{3x}}.$$
