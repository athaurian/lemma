---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q221
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q221.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$H(x) = \dfrac{3}{\sqrt{x} - 2}$

## Hint

Subtract the fractions, then rationalize $\sqrt{x} - \sqrt{x + h}$ with its conjugate.

## Solution

$$H'(x) = \lim_{h \to 0} \frac{\dfrac{3}{\sqrt{x + h} - 2} - \dfrac{3}{\sqrt{x} - 2}}{h} = \lim_{h \to 0} \frac{3(\sqrt{x} - \sqrt{x + h})}{h(\sqrt{x + h} - 2)(\sqrt{x} - 2)}.$$
Since $\sqrt{x} - \sqrt{x + h} = \dfrac{x - (x + h)}{\sqrt{x} + \sqrt{x + h}} = \dfrac{-h}{\sqrt{x} + \sqrt{x + h}}$,
$$H'(x) = \lim_{h \to 0} \frac{-3}{(\sqrt{x} + \sqrt{x + h})(\sqrt{x + h} - 2)(\sqrt{x} - 2)} = \frac{-3}{2\sqrt{x}(\sqrt{x} - 2)^2}.$$
