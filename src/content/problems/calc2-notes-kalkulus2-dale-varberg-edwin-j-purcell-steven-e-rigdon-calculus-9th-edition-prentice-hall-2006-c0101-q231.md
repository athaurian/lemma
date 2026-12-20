---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q231
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q231.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{t \to x} \frac{t^2 - x^2}{t - x}$$

## Hint

Treat $x$ as fixed and compare with $\lim_{t \to x} \dfrac{f(t) - f(x)}{t - x}$ for $f(t) = t^2$.

## Solution

With $f(t) = t^2$, the limit is $\lim_{t \to x} \dfrac{f(t) - f(x)}{t - x} = f'(x)$, the derivative of the squaring function at the point $x$. Since $f'(t) = 2t$,
$$\lim_{t \to x} \frac{t^2 - x^2}{t - x} = 2x.$$
