---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q233
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q233.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 114 / book p. 105)"
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function and at what point? (See Example 6.)

$$\lim_{x \to t} \frac{\dfrac{2}{x} - \dfrac{2}{t}}{x - t}$$

## Hint

Treat $t$ as fixed and compare with $\lim_{x \to t} \dfrac{f(x) - f(t)}{x - t}$ for $f(x) = \dfrac{2}{x}$.

## Solution

With $f(x) = \dfrac{2}{x}$, the limit is $\lim_{x \to t} \dfrac{f(x) - f(t)}{x - t} = f'(t)$, the derivative of $2/x$ at the point $t$. Since $f'(x) = -\dfrac{2}{x^2}$,
$$\lim_{x \to t} \frac{\dfrac{2}{x} - \dfrac{2}{t}}{x - t} = -\frac{2}{t^2}.$$
