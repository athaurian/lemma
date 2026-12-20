---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q219
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q219.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

Use $f'(x) = \lim_{h \to 0} [f(x + h) - f(x)]/h$ to find the derivative at $x$.

$g(x) = \sqrt{3x}$

## Hint

Rationalize the numerator by multiplying by $\sqrt{3(x + h)} + \sqrt{3x}$.

## Solution

$$g'(x) = \lim_{h \to 0} \frac{\sqrt{3(x + h)} - \sqrt{3x}}{h} = \lim_{h \to 0} \frac{3(x + h) - 3x}{h(\sqrt{3(x + h)} + \sqrt{3x})}.$$
The numerator is $3h$, so
$$g'(x) = \lim_{h \to 0} \frac{3}{\sqrt{3(x + h)} + \sqrt{3x}} = \frac{3}{2\sqrt{3x}}.$$
