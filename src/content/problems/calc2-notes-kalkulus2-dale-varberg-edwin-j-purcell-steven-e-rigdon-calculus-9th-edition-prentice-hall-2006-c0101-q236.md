---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q236
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q236.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{h \to 0} \frac{\tan(t + h) - \tan t}{h}$$

## Hint

This is exactly the difference quotient of $f(t) = \tan t$ at the point $t$.

## Solution

The limit is $\lim_{h \to 0} \dfrac{f(t + h) - f(t)}{h}$ with $f(t) = \tan t$, that is, the derivative of the tangent at the point $t$. Since $f'(t) = \sec^2 t$,
$$\lim_{h \to 0} \frac{\tan(t + h) - \tan t}{h} = \sec^2 t.$$
