---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q234
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q234.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{x \to y} \frac{\sin x - \sin y}{x - y}$$

## Hint

Treat $y$ as fixed and compare with $\lim_{x \to y} \dfrac{f(x) - f(y)}{x - y}$ for $f(x) = \sin x$.

## Solution

With $f(x) = \sin x$, the limit is $\lim_{x \to y} \dfrac{f(x) - f(y)}{x - y} = f'(y)$, the derivative of $\sin x$ at the point $y$. Since $f'(x) = \cos x$,
$$\lim_{x \to y} \frac{\sin x - \sin y}{x - y} = \cos y.$$
